<?php

declare(strict_types=1);

namespace Svchk\Devkit\Tests\Php;

use Illuminate\Filesystem\Filesystem;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Process\Process;

final class ConventionsTest extends TestCase
{
    /** @return iterable<string, array{string, string, string|null}> */
    public static function examples(): iterable
    {
        yield 'dependency name' => ['Probe.php', 'class BodySanitizer {} class Probe { public function __construct(BodySanitizer $sanitizer) {} }', 'devkit.dependencyName'];
        yield 'full dependency name' => ['Probe.php', 'class BodySanitizer {} class Probe { public function __construct(BodySanitizer $bodySanitizer) {} }', null];
        yield 'interface collaborator' => ['Probe.php', 'interface AssetUrl {} class Probe { public function __construct(AssetUrl $url) {} }', 'devkit.dependencyName'];
        yield 'external parameter contract' => ['Probe.php', 'class Probe extends \Illuminate\Support\ServiceProvider { public function __construct($app) { parent::__construct($app); } }', null];
        yield 'enum case' => ['Probe.php', 'enum Choice { case Invalid; }', 'devkit.enumCase'];
        yield 'valid enum case' => ['Probe.php', 'enum Choice { case validCase; }', null];
        yield 'event suffix' => ['Changed.php', 'class Changed { use \Illuminate\Foundation\Events\Dispatchable; }', 'devkit.eventJobName'];
        yield 'event filename' => ['Other.php', 'class ChangedEvent { use \Illuminate\Foundation\Events\Dispatchable; }', 'devkit.eventJobName'];
        yield 'valid event' => ['ChangedEvent.php', 'class ChangedEvent { use \Illuminate\Foundation\Events\Dispatchable; }', null];
        yield 'component service' => ['Probe.php', 'namespace Example\\Product\\Api\\Probe\\Services; class ProbeService {}', 'devkit.componentService'];
        yield 'job suffix' => ['Rebuild.php', 'class Rebuild { use \Illuminate\Foundation\Queue\Queueable; }', 'devkit.eventJobName'];
    }

    public function test_direct_convention_entry_point_rejects_a_link_into_git_state(): void
    {
        $root = dirname(__DIR__, 2);
        $directory = $root . '/tmp/state-boundary-' . bin2hex(random_bytes(8));
        mkdir($directory . '/.git', 0755, true);
        file_put_contents($directory . '/.git/HEAD', 'preserved');
        file_put_contents($directory . '/devkit.json', json_encode([
            'schemaVersion' => 1,
            'stateDirectory' => 'state',
        ], JSON_THROW_ON_ERROR));
        symlink($directory . '/.git', $directory . '/state');
        symlink($root . '/vendor', $directory . '/vendor');

        try {
            $process = new Process(
                [PHP_BINARY, $root . '/bin/conventions.php'],
                $directory,
                timeout: 30
            );
            $process->run();

            self::assertSame(2, $process->getExitCode());
            self::assertStringContainsString('Git state', $process->getErrorOutput());
            self::assertSame('preserved', file_get_contents($directory . '/.git/HEAD'));
            self::assertSame(['HEAD'], array_values(array_diff(scandir($directory . '/.git'), ['.', '..'])));
        } finally {
            $filesystem = new Filesystem;
            $filesystem->deleteDirectory($directory);
        }
    }

    public function test_scoped_check_reports_new_discarded_method_results(): void
    {
        $root = dirname(__DIR__, 2);
        $directory = $root . '/tmp/method-results-' . bin2hex(random_bytes(8));
        mkdir($directory . '/state', 0755, true);
        symlink($root . '/vendor', $directory . '/vendor');
        file_put_contents($directory . '/devkit.json', '{"schemaVersion":1,"stateDirectory":"state"}');

        $source = <<<'PHP'
            <?php

            final class CacheSettings
            {
                #[\NoDiscard]
                public function ttl(): int
                {
                    $ttl = config('cache.ttl', 300);
                    $this->validateTtl($ttl);

                    return $ttl;
                }

                #[\NoDiscard]
                public static function defaultTtl(): int
                {
                    return 300;
                }

                public function validate(): void
                {
                    $this->validateTtl(config('cache.ttl', 300));
                }

                public function logRefresh(): bool
                {
                    return error_log('Cache refreshed.');
                }

                private function validateTtl(mixed $ttl): void
                {
                    if (!is_int($ttl) || $ttl < 1) {
                        throw new InvalidArgumentException('Expected a positive TTL.');
                    }
                }
            }

            function refresh(CacheSettings $settings, ?CacheSettings $other): int
            {
                // Discarded calls
                $settings->validate();
                $settings->logRefresh();
                (void) $settings->logRefresh();

                return $settings->ttl() + CacheSettings::defaultTtl();
            }
            PHP;
        $discardedCalls = <<<'PHP'
                $settings->ttl();
                $other?->ttl();
                CacheSettings::defaultTtl();
            PHP;
        $path = $directory . '/CacheSettings.php';
        file_put_contents($path, str_replace('    // Discarded calls', $discardedCalls, $source));
        $scope = [
            'paths' => ['CacheSettings.php'],
            'baseline' => [],
        ];
        $scopePath = $directory . '/state/scope.json';
        file_put_contents($scopePath, json_encode($scope, JSON_THROW_ON_ERROR));

        try {
            $process = new Process(
                [PHP_BINARY, $root . '/bin/conventions.php'],
                $directory,
                ['DEVKIT_AGENT_SCOPE_FILE' => 'state/scope.json'],
                timeout: 30
            );
            $process->run();

            self::assertSame(1, $process->getExitCode(), $process->getOutput() . $process->getErrorOutput());
            $report = json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR);
            self::assertSame([], $report['errors']);
            self::assertSame([
                'method.resultDiscarded',
                'method.resultDiscarded',
                'staticMethod.resultDiscarded',
            ], array_column($report['diagnostics'], 'rule'));
            self::assertSame([], $report['preexisting']);

            $scope['baseline'] = [$report['diagnostics'][0]];
            file_put_contents($scopePath, json_encode($scope, JSON_THROW_ON_ERROR));
            $process->run();

            self::assertSame(1, $process->getExitCode(), $process->getOutput() . $process->getErrorOutput());
            self::assertSame([
                'diagnostics' => array_slice($report['diagnostics'], 1),
                'preexisting' => $scope['baseline'],
                'errors' => [],
            ], json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR));

            file_put_contents($path, $source);
            $process->run();

            self::assertSame(0, $process->getExitCode(), $process->getOutput() . $process->getErrorOutput());
            self::assertSame(['diagnostics' => [], 'preexisting' => [], 'errors' => []], json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR));
        } finally {
            $filesystem = new Filesystem;
            $filesystem->deleteDirectory($directory);
        }
    }

    #[DataProvider('examples')]
    public function test_reports_conventions_in_an_independent_namespace(string $filename, string $declaration, ?string $expected): void
    {
        $root = dirname(__DIR__, 2);
        $directory = $root . '/tmp/conventions-' . bin2hex(random_bytes(8));
        mkdir($directory, 0755, true);
        file_put_contents($directory . '/' . $filename, "<?php\nnamespace Example\\Product\\Main\\Probe;\n" . $declaration . "\n");
        $configuration = "includes:\n    - " . $root . "/config/conventions.neon\nparameters:\n    customRulesetUsed: true\n    level: null\n    tmpDir: " . $directory . "/cache\n    devkitNamespace: Example\\Product\n";
        file_put_contents($directory . '/phpstan.neon', $configuration);

        try {
            $process = new Process(
                [
                    PHP_BINARY,
                    $root . '/vendor/bin/phpstan',
                    'analyse',
                    '--configuration=' . $directory . '/phpstan.neon',
                    '--autoload-file=' . $root . '/vendor/autoload.php',
                    '--no-progress',
                    '--error-format=json',
                    $directory . '/' . $filename,
                ],
                $root,
                timeout: 60
            );
            $process->run();

            $report = json_decode($process->getOutput(), true, flags: JSON_THROW_ON_ERROR);

            self::assertSame([], $report['errors'], $process->getErrorOutput());
            self::assertSame($expected === null ? 0 : 1, $process->getExitCode(), $process->getOutput() . $process->getErrorOutput());

            if ($expected !== null) {
                self::assertSame($expected, $report['files'][$directory . '/' . $filename]['messages'][0]['identifier']);
            }
        } finally {
            $filesystem = new Filesystem;
            $filesystem->deleteDirectory($directory);
        }
    }
}
