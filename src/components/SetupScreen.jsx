export function SetupScreen() {
  return (
    <div className="setup-screen">
      <div className="setup-screen__card glass">
        <h1>Firebase not configured</h1>
        <p>
          Copy <code>.env.example</code> to <code>.env.local</code> and add your Firebase web config.
          Until then the archive stays in setup mode and never pretends to be signed in.
        </p>
      </div>
    </div>
  );
}
