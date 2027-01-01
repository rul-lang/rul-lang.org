/** Caveats shared by llms.txt and llms-full.txt. */
export const ENZY_CAVEATS =
	"Enzy caveats: /health repeats identical request bytes (with 256 distinct local requests the margin over C++ drops from 4.4% to 0.5%); Enzy's build was timed alone, while C++, Go and Rust were built in parallel and Rust's 16.3 s includes downloading crates; every stack calls the system libsqlite3.so through FFI.";

export const LIMITATIONS = `- No package manager yet (#103).
- Popcount is not lowered to hardware instructions (#147).
- In releases up to v1.3.4, column pipelines in x86_64 baseline builds need AVX or AVX2 (#156).
- Above 1,024 elements, Tier 2 ReduceSum can differ from Tier 0, Tier 1 and AOT in the low bits.
- Self-hosting is a proposal under discussion (#102); there is no code for it yet.`;
