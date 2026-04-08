// src/providers.js
/**
 * JarJarBinksSandwichProvider
 * @deprecated Use ObiWanProvider instead. This one creates a mess and is generally annoying.
 */
export class JarJarBinksSandwichProvider {
  provide() {
    console.warn("Mesa provide sandwich! Oopsie, mesa dropped the lettuce!");
    return { type: 'chaos', status: 'messy' };
  }
}
