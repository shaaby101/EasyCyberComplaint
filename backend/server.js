import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { getGroqCredentialDiagnostics, isGroqConfigured } from './services/groqService.js';

const backendEnvPath = fileURLToPath(new URL('./.env', import.meta.url));
const keyWasSetBeforeDotenv = process.env.GROQ_API_KEY !== undefined;
const dotenvResult = dotenv.config({ path: backendEnvPath });
const credentialSource = keyWasSetBeforeDotenv
  ? 'process environment'
  : Object.prototype.hasOwnProperty.call(dotenvResult.parsed || {}, 'GROQ_API_KEY')
    ? 'backend/.env'
    : 'missing';

const PORT = Number(process.env.PORT) || 5000;
const app = createApp();

app.listen(PORT, () => {
  console.log(`SAHAYA backend running on http://localhost:${PORT}`);
  const diagnostics = getGroqCredentialDiagnostics(credentialSource);
  console.log(
    `[SAHAYA Config] GROQ_API_KEY loaded=${diagnostics.loaded}; source=${diagnostics.source}; length=${diagnostics.length}; trimmedLength=${diagnostics.trimmedLength}; outerWhitespace=${diagnostics.hasOuterWhitespace}; internalWhitespace=${diagnostics.hasInternalWhitespace}; groqPrefix=${diagnostics.hasGroqPrefix}`
  );
  console.log(`AI Voice Extraction (Groq): ${isGroqConfigured() ? 'Configured' : 'Not configured (set GROQ_API_KEY in backend/.env)'}`);
});
