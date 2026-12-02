"use client";

import { createAuthClient } from "better-auth/react";

/**
 * Same-origin client: baseURL is derived from the current page, never
 * hardcoded, so it works on localhost, the preview host and production.
 */
export const authClient = createAuthClient();
