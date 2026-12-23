#![no_std]
//! Demo target for Provenance.
//!
//! The honest build is deployed from a clean commit. For the tampered demo, change
//! `greeting()` locally, build, and deploy it with the *original* SEP-58 metadata:
//! `provenance verify` must then report a Mismatch.
use soroban_sdk::{contract, contractimpl, symbol_short, vec, Env, Symbol, Vec};

#[contract]
pub struct Hello;

#[contractimpl]
impl Hello {
    pub fn hello(env: Env, to: Symbol) -> Vec<Symbol> {
        vec![&env, Self::greeting(), to]
    }

    pub fn greeting() -> Symbol {
        symbol_short!("Hello")
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::{symbol_short, vec, Env};

    #[test]
    fn says_hello() {
        let env = Env::default();
        let id = env.register(Hello, ());
        let client = HelloClient::new(&env, &id);
        assert_eq!(
            client.hello(&symbol_short!("Orbit")),
            vec![&env, symbol_short!("Hello"), symbol_short!("Orbit")]
        );
    }
}
