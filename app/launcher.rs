//! Compatibility entry point: all reader UI is built from the React Native app.
use std::{env, path::PathBuf, process::{Command, ExitCode}};
fn main() -> ExitCode {
    let executable = env::current_exe().expect("Cannot locate the reader launcher");
    let root = executable.parent().and_then(|p| p.parent()).and_then(|p| p.parent())
        .filter(|p| p.join("Komorebi").is_file())
        .map(PathBuf::from).unwrap_or_else(|| PathBuf::from(env!("CARGO_MANIFEST_DIR")));
    let bundle_host = root.join("dist/mac-arm64/Komorebi.app/Contents/MacOS/Komorebi");
    let mut command = Command::new(if bundle_host.is_file() { bundle_host } else { root.join("Komorebi") });
    command.args(env::args_os().skip(1));
    #[cfg(unix)] {
        use std::os::unix::process::CommandExt;
        let error = command.exec();
        eprintln!("Cannot open the reader: {error}");
        ExitCode::FAILURE
    }
    #[cfg(not(unix))] {
        match command.status() {
            Ok(s) if s.success() => ExitCode::SUCCESS,
            Ok(_) => ExitCode::FAILURE,
            Err(e) => { eprintln!("Cannot open the reader: {e}"); ExitCode::FAILURE }
        }
    }
}
