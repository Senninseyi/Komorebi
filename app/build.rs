use std::process::Command;
fn main() {
    for source in ["build.mjs", "App.tsx", "index.tsx", "index.html", "src", "DesktopHost.swift", "package.json", "package-lock.json"] {
        println!("cargo:rerun-if-changed={source}");
    }
    let status = Command::new("node")
        .arg("build.mjs")
        .status()
        .expect("Node is required to build the React Native interface");
    assert!(status.success(), "React Native desktop build failed");
}
