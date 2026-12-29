/*
 * Future authentication boundary.
 *
 * This file intentionally contains no Firebase SDK, project identifiers,
 * API keys, or credentials. Replace the demo provider only after choosing
 * and configuring Firebase in a secure, reviewed implementation.
 */
export class AccountProvider {
  async signIn() {
    throw new Error("Authentication is not configured. This is a demonstration.");
  }

  async register() {
    throw new Error("Registration is not configured. This is a demonstration.");
  }

  async signOut() {
    throw new Error("Sign-out is not configured. This is a demonstration.");
  }
}
