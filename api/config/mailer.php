<?php
declare(strict_types=1);

function send_otp_email(array $user, string $purpose, string $code): bool
{
    $to = (string)($user['email'] ?? '');
    $from = getenv('SMTP_FROM') ?: getenv('EMAIL_FROM') ?: getenv('SMTP_USER') ?: '';
    $name = getenv('SMTP_FROM_NAME') ?: 'ILPHOTEX';
    if (!filter_var($to, FILTER_VALIDATE_EMAIL) || !filter_var($from, FILTER_VALIDATE_EMAIL)) {
        error_log('OTP email is not configured with valid recipient and sender addresses.');
        return false;
    }

    $subjects = [
        'registration' => 'Verify your ILPHOTEX account',
        'login' => 'Your ILPHOTEX login verification code',
        'password_reset' => 'Your ILPHOTEX password reset code',
    ];
    $subject = $subjects[$purpose] ?? 'Your ILPHOTEX verification code';
    $message = "Dear {$user['name']},\r\n\r\nYour ILPHOTEX verification code is {$code}. It expires in 10 minutes.\r\n";
    $host = trim((string)(getenv('SMTP_HOST') ?: ''));

    if ($host === '') {
        return mail($to, $subject, $message, 'From: ' . $name . ' <' . $from . '>');
    }

    $port = (int)(getenv('SMTP_PORT') ?: 587);
    $implicitTls = filter_var(getenv('SMTP_SECURE') ?: false, FILTER_VALIDATE_BOOLEAN);
    $transport = $implicitTls ? 'ssl://' : 'tcp://';
    $socket = @stream_socket_client($transport . $host . ':' . $port, $errorNumber, $errorMessage, 15, STREAM_CLIENT_CONNECT);
    if (!$socket) {
        error_log('OTP SMTP connection failed: ' . $errorMessage);
        return false;
    }

    stream_set_timeout($socket, 15);
    $readResponse = static function (array $expected) use ($socket): bool {
        $response = '';
        do {
            $line = fgets($socket, 515);
            if ($line === false) return false;
            $response = $line;
        } while (strlen($line) >= 4 && $line[3] === '-');
        return in_array((int)substr($response, 0, 3), $expected, true);
    };
    $sendCommand = static function (string $command, array $expected) use ($socket, $readResponse): bool {
        if (fwrite($socket, $command . "\r\n") === false) return false;
        return $readResponse($expected);
    };

    try {
        $domain = preg_replace('/[^a-zA-Z0-9.-]/', '', (string)(gethostname() ?: 'localhost')) ?: 'localhost';
        if (!$readResponse([220]) || !$sendCommand('EHLO ' . $domain, [250])) throw new RuntimeException('SMTP greeting failed.');

        if (!$implicitTls && $port === 587) {
            if (!$sendCommand('STARTTLS', [220]) || !stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('SMTP TLS negotiation failed.');
            }
            if (!$sendCommand('EHLO ' . $domain, [250])) throw new RuntimeException('SMTP TLS greeting failed.');
        }

        $username = (string)(getenv('SMTP_USER') ?: '');
        $password = (string)(getenv('SMTP_PASSWORD') ?: '');
        if ($username !== '' || $password !== '') {
            if (!$sendCommand('AUTH LOGIN', [334])
                || !$sendCommand(base64_encode($username), [334])
                || !$sendCommand(base64_encode($password), [235])) {
                throw new RuntimeException('SMTP authentication failed.');
            }
        }

        if (!$sendCommand('MAIL FROM:<' . $from . '>', [250])
            || !$sendCommand('RCPT TO:<' . $to . '>', [250, 251])
            || !$sendCommand('DATA', [354])) {
            throw new RuntimeException('SMTP rejected the message envelope.');
        }

        $headers = [
            'From: =?UTF-8?B?' . base64_encode($name) . '?= <' . $from . '>',
            'To: <' . $to . '>',
            'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=',
            'Date: ' . date(DATE_RFC2822),
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: 8bit',
        ];
        $payload = implode("\r\n", $headers) . "\r\n\r\n" . str_replace("\n", "\r\n", str_replace("\r\n", "\n", $message));
        $payload = preg_replace('/(?m)^\./', '..', $payload);
        if (fwrite($socket, $payload . "\r\n.\r\n") === false || !$readResponse([250])) {
            throw new RuntimeException('SMTP failed to accept the message.');
        }
        $sendCommand('QUIT', [221]);
        fclose($socket);
        return true;
    } catch (Throwable $error) {
        fclose($socket);
        error_log('OTP SMTP delivery failed: ' . $error->getMessage());
        return false;
    }
}
