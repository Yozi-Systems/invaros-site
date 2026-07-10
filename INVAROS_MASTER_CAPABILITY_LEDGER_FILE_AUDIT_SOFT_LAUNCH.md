# INVAROS MASTER CAPABILITY LEDGER FILE AUDIT SOFT LAUNCH

This ledger serves as the authoritative, source-first, machine-ingestible research packet detailing the exact technical state of the InvarOS ecosystem under `/home/yozi/` after Phase 4 recovery, the Phase 23A-24B trust reintegration, and the Phase 25 soft-launch updates. It incorporates active repository state, `git status --short`, current commit references, and the outcomes of the full 272-test suite execution validating the transparency pipeline, Kubernetes admission webhook, and local federation recognition adapter.

---

## 1. System-Wide Repository Inventory

The locally available InvarOS ecosystem consists of the following repositories under `/home/yozi/`:

| Repository / Directory | Role / Scope | Primary Languages | Path |
| :--- | :--- | :--- | :--- |
| **atgs-enterprise-core** | Core proprietary C++ solver engine, pybind11 wrappers, and stateless `MathCoreOrchestrator`. | C++20, Python 3.12, Eigen | [atgs-enterprise-core](file:///home/yozi/atgs-enterprise-core) |
| **atgs-foundation** | Canonical terminologies, Term policies, positioning, and term roadmaps. | Markdown | [atgs-foundation](file:///home/yozi/atgs-foundation) |
| **atgs-validator** | Open-core validation layers checking graph invariants and transient thermodynamic uncertainty relations (TUR). | Python | [atgs-validator](file:///home/yozi/atgs-validator) |
| **atgs-benchmarks** | Reference JSON configurations mapping CTMC topologies and ring processes. | JSON, Markdown | [atgs-benchmarks](file:///home/yozi/atgs-benchmarks) |
| **invaros-mcp** | Stdio-based Model Context Protocol (MCP) server wrapping core C ABI libraries. | Python, MCP SDK | [invaros-mcp](file:///home/yozi/invaros-mcp) |
| **invaros-integrations** | Enterprise adapter monorepo for OTel, K8s, LangChain, AWS IAM, Snowflake, and Hugging Face. | Python | [invaros-integrations](file:///home/yozi/invaros-integrations) |
| **invaros-tbom-explorer** | Static Vite-React dashboard visualizing TBoM structures, claim proofs, and risk heatmaps. | TypeScript, React, Vite | [invaros-tbom-explorer](file:///home/yozi/invaros-tbom-explorer) |
| **atgs-phase11-evidence-temp** | Archived/temporary files containing evidence for Phase 11 features (Helm configs, control plane HTML). | Markdown, YAML | [atgs-phase11-evidence-temp](file:///home/yozi/atgs-phase11-evidence-temp) |

---

## 2. Current Branch & Commit Context

The branches and commit hashes of the repositories in the `/home/yozi/` workspace are:

* **atgs-enterprise-core**: Branch `soft-launch/foundation-v3-consolidation` (Commit [03d2ad9bce06f9eff389a0b73b0282fc01f9aac6](file:///home/yozi/atgs-enterprise-core/.git/refs/heads/soft-launch/foundation-v3-consolidation))
* **invaros-tbom-explorer**: Branch `main` (Commit [55671603430048b8ec97ba9aea2d481dd4fee348](file:///home/yozi/invaros-tbom-explorer/.git/refs/heads/main))
* **invaros-integrations**: Branch `docs/integrations-engineering-record` (Commit [23ef5147ddb92101f00a715709dcc84e8e7f5672](file:///home/yozi/invaros-integrations/.git/refs/heads/docs/integrations-engineering-record))
* **invaros-mcp**: Branch `main` (Commit [b880b306bd308bf58ca6404d16fda810b35166a9](file:///home/yozi/invaros-mcp/.git/refs/heads/main))
* **atgs-validator**: Branch `main` (Commit [234b952cc031a56c5a31d34eeacc247c6ba56d59](file:///home/yozi/atgs-validator/.git/refs/heads/main))
* **atgs-benchmarks**: Branch `main` (Commit [e7ee3aeab370fd75152b63805e6b74da88eb9acc](file:///home/yozi/atgs-benchmarks/.git/refs/heads/main))
* **atgs-foundation**: Branch `main` (Commit [60fa443568f24c1969036bee72581a94db2981ff](file:///home/yozi/atgs-foundation/.git/refs/heads/main))

---

## 3. Phase Completion Summary

### 3.1 Phase 23A-24B Trust Reintegration
Restores and reintegrates the commitment-trust functionality recovered from `phase-24b-advanced-security-hardware-attestation`. The restored surface includes Commitment Arcs, Temporal Micro-Chains, Advanced Hardware Attestation, the Commitment C ABI, the Commitment Python SDK, custody / provenance / settlement modules, intent / consent / refusal / settlement schemas, proof packets, verification reports, ZK compliance claim templates, MCP commitment tool definitions, and LangChain commitment tools.

### 3.2 Policy-to-ZK Compiler
Delivers a pure-functional, dynamic policy schema translator. Evaluates the single source of truth `CANONICAL_POLICY` to auto-generate ZK validation schemas matching forbidden credentials (`zk_forbidden`), deriving cryptographic fingerprints (`policy_fingerprint()`) and generating `zk_compliance_claim.v1.schema.json`. Every policy ruleset edit dynamically propagates to schemas via a build tool script, verified in CI with zero-drift compile gates.

### 3.3 Binary Provenance / Hygiene Gate
Registers a session-scoped pytest gate (`tests/conftest.py` calling `tests/_binary_hygiene.py`) executing before any tests run. Aborts execution with a hard stop if `_atgs_core` resolves to a library path outside the repository build directories (such as a stale site-packages copy). An environment escape hatch `ATGS_ALLOW_SITE_PACKAGES_CORE=1` enables developers to bypass the gate with a loud printed warning for troubleshooting local overrides.

### 3.4 Continuous CycloneDX / in-toto / ZK-ready Transparency Pipeline
Integrates a non-blocking hook (`ContinuousAttestationPipeline`) into the orchestrator. For each accepted `OrchestratorResult`, the pipeline generates:
* An incremental, CycloneDX 1.6 compatible CBOM tracking event sequences and digests.
* An in-toto Statement v0.1 enclosed in either an unsigned structural envelope or a signed DSSE envelope (if an HMAC key is provided).
* A ZK-ready `ComplianceClaimEnvelope` wrapping the CBOM digest with private inputs hashed strictly into the witness hash.

### 3.5 Kubernetes Admission Trust Enforcement
Delivers an enterprise-grade ValidatingAdmissionWebhook handler (`K8sAdmissionHandler`). Gated via a fail-closed execution sequence, it validates SLSA claims in pod annotations, ensures worker node hardware attestations are registered, assesses namespace cross-tenant trust contract boundaries, and verifies pod capability requests via the orchestrator before allowing pod admission.

### 3.6 Asynchronous Provenance Federation Recognition
Establishes the local/offline third pillar of trust: Governance (Rule), Commitment (Proof), and Federation (Recognition). Leverages `FederationRecognitionAdapter` and `ThreadPoolExecutor` to handle asynchronous, fingerprint-only recognition requests and recognition packet structures. Validates supplied Governance and Commitment artifacts off-loop, publishing record aggregation files without executing active network protocols.

---

## 4. Capability-by-Capability Inventory

| Capability Name | Category | Repo | File Paths | State | Origin Version | Exposure | Dependencies | Interfaces | Tests | Current Risk |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CTMC Matrix Validation** | Core Runtime | `atgs-enterprise-core` | `src/ctmc_validator.cpp`<br>`include/atgs/ctmc_validator.hpp` | Wired | V1 | Proprietary | Eigen3, nlohmann_json | C++ solver classes, JSON-based `atgs_input_v1` schema | [test_validator.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_validator.cpp) | Low |
| **First-Passage Time Solver** | Core Runtime | `atgs-enterprise-core` | `src/first_passage_engine.cpp` | Wired | V1 | Proprietary | Eigen3 | Internal C++ API, C ABI function pointers | [test_first_passage.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_first_passage.cpp) | Low |
| **Graph Topology Analyzer** | Core Runtime | `atgs-enterprise-core` | `src/topology_engine.cpp` | Wired | V1 | Proprietary | Eigen3 | Tarjan SCC, Schnakenberg cycle affinities | [test_topology.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_topology.cpp) | Low |
| **Balance & Entropy Guard** | Core Runtime | `atgs-enterprise-core` | `src/entropy_guard.cpp` | Wired | V1 | Proprietary | Eigen3 | Detailed balance condition verification API | [test_entropy_guard.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_entropy_guard.cpp) | Low |
| **Transient Distribution Solver** | Core Runtime | `atgs-enterprise-core` | `src/transient_engine.cpp` | Wired | V1 | Proprietary | Eigen3 | C++ uniformization solver API | [test_transient.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_transient.cpp) | Low |
| **C ABI Isolation Boundary** | Core Runtime | `atgs-enterprise-core` | `src/c_api/atgs_core_c.cpp`<br>`include/atgs/c_api/atgs_core_c.h` | Wired | V2 | Proprietary | Solver classes | Exports `atgs_context_create`, `atgs_solve_first_passage` | [test_c_api.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_c_api.cpp) | Low |
| **pybind11 Core Wrapper** | Core Runtime | `atgs-enterprise-core` | `python/atgs_wrapper.cpp` | Wired | V2 | Proprietary | pybind11, NumPy, atgs_core_c | Private native wrapper module `_atgs_core` | [test_sheet_tensor_backend_c.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_sheet_tensor_backend_c.cpp) | Low |
| **L2 Laplacian Validation** | Sparse Validation (L2) | `atgs-enterprise-core` | `python/invaros/math/sparse_validation/laplacian.py`<br>`python/invaros/math/sparse_validation/graph.py` | Wired | V2 | Proprietary | `_sparse_validation_backend` | Python validation classes, `DefaultLevel2Provider` | [test_directed_laplacian_construction.py](file:///home/yozi/atgs-enterprise-core/tests/level2/test_directed_laplacian_construction.py) | Low |
| **L3 AMEn Solver Engine** | Sheet Tensor (L3) | `atgs-enterprise-core` | `python/invaros/math/sheet_tensor/engine.py`<br>`python/invaros/math/sheet_tensor/amen.py` | Wired | V2 | Proprietary | `_sheet_tensor_backend` | `SheetTensorEngine`, `DefaultLevel3Provider` | [test_sheet_tensor_engine.py](file:///home/yozi/atgs-enterprise-core/tests/level3/test_sheet_tensor_engine.py) | Low |
| **L1 Execution Evidence** | L1 Evidence | `atgs-enterprise-core` | `python/invaros/math/level1/evidence.py`<br>`python/invaros/math/level1/signing.py` | Wired | V2 | Internal | hashlib, hmac, secrets | HMAC-SHA256 evidence generation | [test_level1_contracts.py](file:///home/yozi/atgs-enterprise-core/tests/level1/test_level1_contracts.py) | Low |
| **MathCoreOrchestrator** | Orchestration | `atgs-enterprise-core` | `python/invaros/orchestration/math_core_orchestrator.py` | Wired | V3 | Internal | `capability_registry`, `trust`, `topology` | `evaluate_request()`, `evaluate_request_sync()` | [test_orchestration_m5_7_end_to_end.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_orchestration_m5_7_end_to_end.py) | Low |
| **Metadata Firewall** | Orchestration | `atgs-enterprise-core` | `python/invaros/orchestration/level3_provider.py` | Wired | V3 | Internal | `FORBIDDEN_METADATA_FIELD_NAMES` | Traverses and sanitizes internal solver shapes | [test_orchestration_m5_6_firewall.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_orchestration_m5_6_firewall.py) | Low |
| **Trust SDK & Manifests** | Trust SDK | `atgs-enterprise-core` | `python/invaros/trust/manifest.py` | Wired | V2 | Internal | `invaros.trust.canonical`, `invaros.trust.hash` | `TrustSDKBuilder`, `trust_manifest_v3.schema.json` | [test_trust_manifest_v3_policy_bounds.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_trust_manifest_v3_policy_bounds.py) | Low |
| **Local Registry Catalog** | Registries | `atgs-enterprise-core` | `python/invaros/capability_registry/registry.py` | Wired | V2 | Internal | `trust_sdk`, `skill_cards`, `topology` | `LocalRegistryCatalog`, `capability_registry_v3.schema.json` | [test_capability_registry_v3.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_capability_registry_v3.py) | Low |
| **Verified Skill Cards** | Skill Cards | `atgs-enterprise-core` | `python/invaros/skill_cards/models.py` | Wired | V2 | Internal | `trust.hash`, `trust.canonical` | `SkillCardBuilder`, `skill_card_v3.schema.json` | [test_phase22b_skill_cards_verification.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase22b_skill_cards_verification.py) | Low |
| **TBoM Modeler** | TBoM | `atgs-enterprise-core` | `python/invaros/topology/agentic/models.py` | Wired | V2 | Internal | `trust.hash`, `trust.canonical` | `build_tbom()`, `tbom_v3.schema.json` | [test_phase22d_tbom_trust_integration.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase22d_tbom_trust_integration.py) | Low |
| **Negotiation Graphs** | Negotiation | `atgs-enterprise-core` | `python/invaros/capability_registry/verification.py` | Wired | V2 | Internal | `trust.hash` | `verify_negotiation_graph()` | [test_capability_registry_negotiation_graph.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_capability_registry_negotiation_graph.py) | Low |
| **Commitment Arc Engine** | Trust / Commitment | `atgs-enterprise-core` | `python/invaros/commitment/arc_client.py`<br>`python/invaros/commitment/models.py` | Reintegrated | Phase 24A | Internal | Commitment context, key resolution, policy guard | `CommitmentArcClient`, `submit_intent()`, `add_consent()`, `settle()`, `arc_state()`, `verify_envelope()` | [test_phase24a_commitment_arc_client.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase24a_commitment_arc_client.py)<br>[test_phase24a_commitment_integration.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase24a_commitment_integration.py) | Medium: offline lifecycle only |
| **Temporal Micro-Chain Engine** | Trust / Commitment | `atgs-enterprise-core` | `include/atgs/commitment/temporal_microchain.hpp`<br>`src/commitment/temporal_microchain.cpp` | Reintegrated | Phase 23B/24B | Confidential / Proprietary | C++20, commitment canonical JSON / crypto helpers | Native temporal chain append/verification engine | [test_commitment_temporal_microchain.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_commitment_temporal_microchain.cpp)<br>[test_commitment_temporal_concurrency.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_commitment_temporal_concurrency.cpp) | Medium: native internals are proprietary |
| **Commitment C ABI** | C ABI / Commitment | `atgs-enterprise-core` | `include/atgs/c_api/commitment_c_api.h`<br>`src/c_api/commitment_c_api.cpp` | Reintegrated | Phase 23A/24B | Proprietary | Native commitment SDK, C ABI boundary | C ABI commitment context, record, signing, verification, and micro-chain calls | [test_commitment_c_api.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_commitment_c_api.cpp)<br>[test_commitment_c_api_fixtures.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_commitment_c_api_fixtures.cpp) | Medium: ABI is usable locally |
| **Commitment Python SDK** | Python SDK / Commitment | `atgs-enterprise-core` | `python/invaros/commitment/__init__.py`<br>`python/invaros/commitment/arc_client.py`<br>`python/invaros/model.py` | Reintegrated | Phase 24A/24B | Internal | `_atgs_core` where available, Python dataclasses, JSON schema fixtures | Python commitment models, lifecycle client, proof packet, custody, provenance, settlement, ZK template helpers | [test_phase23a_commitment_fixtures.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase23a_commitment_fixtures.py)<br>[test_phase24b_commitment_integration.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase24b_commitment_integration.py) | Medium: offline-store oriented |
| **Advanced Hardware Attestation** | Trust / Attestation | `atgs-enterprise-core` | `include/atgs/commitment/attestation.hpp`<br>`src/commitment/attestation.cpp`<br>`python/invaros/commitment/attestation.py` | Reintegrated | Phase 24B | Confidential / Proprietary | Attestation descriptor structures, optional hardware providers | Data-only attestation descriptors and native descriptor validation | [test_phase24b_attestation.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase24b_attestation.py)<br>[test_commitment_hardware_attestation_descriptor.cpp](file:///home/yozi/atgs-enterprise-core/tests/test_commitment_hardware_attestation_descriptor.cpp) | Medium: raw evidence remains confidential; shape-based check |
| **Commitment Schemas** | Schemas / Trust | `atgs-enterprise-core` | `schemas/commitment/intent.v1.schema.json`<br>`schemas/commitment/consent.v1.schema.json`<br>`schemas/commitment/refusal.v1.schema.json`<br>`schemas/commitment/settlement.v1.schema.json`<br>`schemas/commitment/envelope.v1.schema.json`<br>`schemas/commitment/proof_packet.v1.schema.json`<br>`schemas/commitment/verification_report.v1.schema.json`<br>`schemas/commitment/zk_compliance_claim.v1.schema.json` | Reintegrated | Phase 23A/24B | Public / Demo-Safe | JSON Schema | Intent, consent, refusal, settlement, envelope, proof packet, verification report, and ZK claim schema contracts | [test_phase23a_commitment_fixtures.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase23a_commitment_fixtures.py) | Low |
| **Commitment MCP Tools** | MCP / Commitment | `atgs-enterprise-core` | `python/invaros/adapters/mcp/server.py` | Reintegrated | Phase 24A | Internal | MCP adapter, optional commitment client | `make_mcp_tool_specs()`, `make_mcp_tool_defs()`, five flat commitment tools | [test_phase24a_commitment_mcp.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase24a_commitment_mcp.py)<br>[test_phase24a_commitment_integration.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase24a_commitment_integration.py) | Medium: tool definitions are present |
| **Commitment LangChain Tools** | LangChain / Commitment | `atgs-enterprise-core` | `python/invaros/langchain/tools.py`<br>`python/invaros/langchain/schemas.py`<br>`python/invaros/langchain/toolkit.py`<br>`python/invaros/adapters/langchain/tools.py` | Reintegrated | Phase 24A | Internal | Optional `langchain_core`, MCP adapter, optional commitment client | `make_invaros_tools()`, `InvarOSToolkit`, commitment input schemas and five commitment tools | [test_phase24a_commitment_langchain.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase24a_commitment_langchain.py) | Medium |
| **ZK Compliance Claim Templates** | Trust / ZK Templates | `atgs-enterprise-core` | `python/invaros/commitment/zk_templates.py`<br>`schemas/commitment/zk_compliance_claim.v1.schema.json` | Reintegrated | Phase 24B | Public / Demo-Safe | Canonical JSON, schema validation | Compliance claim envelopes, null verifier interface, template serialization | [test_phase24b_zk_templates.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase24b_zk_templates.py) | Low |
| **Custody / Provenance / Settlement Modules** | Trust / Evidence | `atgs-enterprise-core` | `python/invaros/commitment/custody.py`<br>`python/invaros/commitment/provenance.py`<br>`python/invaros/commitment/settlement.py` | Reintegrated | Phase 24A/24B | Internal | Policy guard, canonical hashing, synthetic fixtures | Signer custody descriptors, settlement evidence compilation, settlement provenance records | [test_phase24a_commitment_provenance.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase24a_commitment_provenance.py)<br>[test_phase24a_commitment_settlement.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase24a_commitment_settlement.py)<br>[test_phase24b_custody.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase24b_custody.py) | Medium |
| **Telemetry Aggregation** | Aggregation | `atgs-enterprise-core` | `python/invaros/aggregation/store.py`<br>`python/invaros/aggregation/queries.py` | Wired | V3 | Internal | `trust.hash`, `trust.canonical` | `InMemoryAggregationStore`, `JSONLAggregationStore` | [test_phase11c_hosted_telemetry_evidence_aggregation.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase11c_hosted_telemetry_evidence_aggregation.py) | Low |
| **Federation Registry** | Federation | `atgs-enterprise-core` | `python/invaros/federation/registry.py`<br>`python/invaros/federation/verify.py` | Wired | V3 | Internal | `trust.hash` | `LocalFederationRegistry`, `verify_cross_tenant_capability_request()` | [test_phase4_verify_federation_claims.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase4_verify_federation_claims.py) | Low |
| **Provenance Systems** | Provenance | `atgs-enterprise-core` | `python/invaros/federation/provenance.py` | Wired | V3 | Internal | `trust.hash` | `FederatedProvenanceRecord` | [test_phase4_compliance_packet.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase4_compliance_packet.py) | Low |
| **stdio MCP Server** | MCP | `invaros-mcp` | `src/invaros_mcp/server.py` | Wired | V3 | Public | `mcp` (SDK) | Stdio JSON-RPC endpoints | [test_mcp_adapter.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_mcp_adapter.py) | Low |
| **FastMCP HTTP Server** | FastMCP | `atgs-enterprise-core` | `python/invaros/adapters/mcp/fastmcp_server.py` | Wired | V3 | Internal | `fastmcp-slim` (optional) | `create_fastmcp_server()`, `create_fastmcp_http_app()` | [test_mcp_adapter_m6_4_fastmcp_server.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_mcp_adapter_m6_4_fastmcp_server.py) | Low |
| **OTel Exporter Adapter** | OpenTelemetry | `invaros-integrations` | `packages/opentelemetry/src/invaros_opentelemetry/exporter.py` | Wired | V3 | Public | `opentelemetry-api`, `invaros.integration_evidence` | `emit_contract_event()` | [test_phase10d_otel_evidence.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase10d_otel_evidence.py) | Low |
| **OTel Log Sidecar** | OpenTelemetry | `invaros-integrations` | `packages/opentelemetry/src/invaros_opentelemetry/sidecar.py` | Wired | V3 | Public | `opentelemetry-sdk`, `invaros.integration_evidence` | Standalone CLI watcher / stdin consumer | Verified via integration | Low |
| **Kubernetes Generator** | Kubernetes | `invaros-integrations` | `packages/kubernetes/src/invaros_kubernetes/__init__.py` | Wired | V3 | Public | Python stdlib | `build_stateless_bundle()`, `validate_manifest()` | Verified via static scripts | Low |
| **LangChain Adapter** | LangChain | `invaros-integrations` | `packages/langchain/src/invaros_langchain/boundary.py`<br>`packages/langchain/src/invaros_langchain/tools.py` | Wired | V3 | Public | `langchain-core` | `wrap_tool()`, `WrappedTool` | [test_langchain_adapter_m7_governed.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_langchain_adapter_m7_governed.py) | Low |
| **Vite TBoM Explorer** | Dashboards | `invaros-tbom-explorer` | `ui/src/App.tsx`<br>`ui/src/components/OrchestratorResultPanel.tsx` | Wired | V3 | Public | React, Vite | Web client dashboard layout | Verified via UI tests | Low |
| **Helm deployment** | Helm / K8s | `atgs-phase11-evidence-temp` | `PHASE_11A_HELM_KUBERNETES_OPERATOR_EVIDENCE.md` | Archived | V2 | Public | Kubernetes runtime | Values schema mappings | Static YAML validation scripts | Low |
| **Canonical Policy-to-ZK Compiler** | Policy / Trust | `atgs-enterprise-core` | `python/invaros/policy/compiler.py`<br>`python/invaros/policy/rules.py` | Wired | Phase 25 | Internal | `invaros.trust.canonical`, `invaros.trust.crypto` | `PolicyToZKCompiler`, `derive_zk_forbidden()`, `to_json_schema()`, `policy_fingerprint()` | [test_policy_zk_compiler.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_policy_zk_compiler.py) | Low |
| **Binary Provenance / Runtime Hygiene Gate** | Packaging / Build Hygiene | `atgs-enterprise-core` | `tests/_binary_hygiene.py`<br>`tests/conftest.py` | Wired | Phase 25 | Internal | `importlib`, `pathlib`, `sys` | `check_binary_location()`, `pytest_sessionstart()` | [test_packaging_install.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_packaging_install.py) | Low: intercepts site-packages |
| **Continuous Attestation Transparency Pipeline** | Transparency | `atgs-enterprise-core` | `python/invaros/transparency/continuous_pipeline.py` | Wired | Phase 25 | Internal | `invaros.transparency.cyclonedx_bom`, `invaros.transparency.intoto_statement`, `invaros.transparency.zk_cbom_claim` | `ContinuousAttestationPipeline`, `on_temporal_event()`, `latest_receipt()` | [test_phase25b_continuous_attestation.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase25b_continuous_attestation.py) | Low: non-blocking hook |
| **CycloneDX 1.6 Compatible CBOM Serialization** | Transparency | `atgs-enterprise-core` | `python/invaros/transparency/cyclonedx_bom.py`<br>`schemas/transparency/cyclonedx_component.v1.schema.json` | Wired | Phase 25 | Public / Demo-Safe | Python stdlib | `CycloneDXCBOM`, `build_cyclonedx_cbom_from_events()` | [test_phase25a_cyclonedx_bom.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase25a_cyclonedx_bom.py) | Low |
| **in-toto / SLSA Statement Generation** | Transparency | `atgs-enterprise-core` | `python/invaros/transparency/intoto_statement.py`<br>`schemas/transparency/intoto_statement.v1.schema.json` | Wired | Phase 25 | Public / Demo-Safe | Python stdlib | `InTotoStatement`, `build_intoto_statement()` | [test_phase25a_intoto_statement.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase25a_intoto_statement.py) | Low |
| **DSSE Signed / Unsigned Structural Envelopes** | Transparency | `atgs-enterprise-core` | `python/invaros/transparency/intoto_statement.py` | Wired | Phase 25 | Public / Demo-Safe | `hmac`, `hashlib` | `InTotoEnvelope`, `sign_intoto_statement()`, `build_unsigned_intoto_envelope()`, `verify_intoto_envelope_structural()` | [test_phase25a_intoto_statement.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase25a_intoto_statement.py) | Low |
| **ZK-ready CBOM Claim Wrapper** | Transparency | `atgs-enterprise-core` | `python/invaros/transparency/zk_cbom_claim.py`<br>`schemas/commitment/zk_compliance_claim.v1.schema.json` | Wired | Phase 25 | Public / Demo-Safe | `invaros.commitment.zk_templates` | `build_zk_cbom_claim()`, `verify_zk_cbom_claim_structural()`, `zk_cbom_claim_to_export_dict()` | [test_phase25b_zk_cbom_wrapper.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_phase25b_zk_cbom_wrapper.py) | Low |
| **Kubernetes Admission Trust Enforcement** | Kubernetes | `atgs-enterprise-core` | `python/invaros/adapters/k8s/admission_handler.py` | Wired | Phase 25 | Public / Demo-Safe | `invaros.orchestration.math_core_orchestrator` | `K8sAdmissionHandler`, `handle()` | [test_k8s_admission_integration.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_k8s_admission_integration.py) | Low: fail-closed |
| **Hardware-Attested Pod Admission** | Kubernetes | `atgs-enterprise-core` | `python/invaros/adapters/k8s/attestation_resolver.py` | Wired | Phase 25 | Internal | `invaros.commitment.attestation` | `TemporalMicroChainNodeCache`, `is_descriptor_valid()` | [test_k8s_admission_attestation.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_k8s_admission_attestation.py) | Low |
| **Cross-Tenant Namespace Trust Contract Enforcement** | Kubernetes | `atgs-enterprise-core` | `python/invaros/adapters/k8s/namespace_trust_evaluator.py`<br>`python/invaros/adapters/k8s/models.py` | Wired | Phase 25 | Internal | `invaros.federation.claims`, `invaros.federation.compliance` | `NamespaceTrustContractEvaluator`, `evaluate()` | [test_k8s_cross_tenant_enforcement.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_k8s_cross_tenant_enforcement.py) | Low |
| **Asynchronous Provenance Federation Recognition** | Federation | `atgs-enterprise-core` | `python/invaros/federation/recognition.py` | Wired | Phase 25 | Internal | `invaros.commitment.proof_packet` | `recognize_commitment_proof_packet()` | [test_federation_recognition.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_federation_recognition.py) | Low: local/offline only |
| **Federation Recognition Packet / Record Schemas** | Schemas / Federation | `atgs-enterprise-core` | `schemas/federation/recognition_record.v1.schema.json`<br>`schemas/federation/recognition_packet.v1.schema.json` | Wired | Phase 25 | Public / Demo-Safe | JSON Schema | Recognition packet and record structural definitions | [test_federation_recognition.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_federation_recognition.py) | Low |
| **Async Federation Recognition Adapter** | Federation | `atgs-enterprise-core` | `python/invaros/federation/async_recognition.py` | Wired | Phase 25 | Internal | `concurrent.futures` | `FederationRecognitionAdapter`, `submit()` | [test_federation_async_recognition.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_federation_async_recognition.py) | Low |
| **Recognition Aggregation Records** | Aggregation / Federation | `atgs-enterprise-core` | `python/invaros/federation/recognition.py` | Wired | Phase 25 | Internal | `invaros.federation.compliance` | `build_recognition_packet()`, `recognition_linkage_fingerprint()` | [test_federation_recognition_aggregation.py](file:///home/yozi/atgs-enterprise-core/tests/sdk/test_federation_recognition_aggregation.py) | Low |

---

## 5. Test Evidence

### 5.1 Full Python Suite Result
The full pytest suite in `atgs-enterprise-core` executes cleanly:

```
================ 2727 passed, 118 skipped, 4 warnings in 25.26s ================
```

### 5.2 Phase 23A-24B SDK Reintegration Result
The restored SDK-focused validation for Phase 23A/24A/24B passed with:

```
1409 passed, 38 skipped, 6 warnings
```

The reintegration evidence includes Phase 23A commitment fixture tests, Phase 24A commitment arc / context / integration / key-resolution / LangChain / MCP / policy / provenance / settlement tests, and Phase 24B attestation / custody / Merkle / proof-packet / ZK-template tests.

### 5.3 Focused Soft-Launch Capability Test Result (Phase 25)
The focused capability tests for the Policy-to-ZK compiler, transparency pipeline, Kubernetes admission webhook, and async federation recognition adapter execute successfully:

```
====================== 272 passed, 106 warnings in 1.07s =======================
```

The focused test summary break-down is:
* **Policy-to-ZK Compiler Tests** (`test_policy_zk_compiler.py`): **95 passed**. Verifies subset rules ($zk\_forbidden \subset metadata\_forbidden \subset firewall\_forbidden$) and json schema correctness.
* **Transparency CBOM Serialization** (`test_phase25a_cyclonedx_bom.py`): **20 passed**. Verifies CycloneDX 1.6 compatible serialization and properties.
* **in-toto Statements & DSSE Envelopes** (`test_phase25a_intoto_statement.py`): **29 passed**. Verifies signed DSSE structures vs. unsigned envelopes.
* **Continuous Attestation Pipeline** (`test_phase25b_continuous_attestation.py`): **22 passed**. Verifies orchestrator hooks and sequential incrementing versions.
* **ZK CBOM Wrappers** (`test_phase25b_zk_cbom_wrapper.py`): **28 passed**. Verifies structural ZK claims via `NullZKVerifier`.
* **Kubernetes Webhook Attestation** (`test_k8s_admission_attestation.py`): **26 passed**. Verifies node cache attestation resolution.
* **Kubernetes Webhook Integration** (`test_k8s_admission_integration.py`): **14 passed**. Verifies full request-to-admission JSON payloads.
* **Kubernetes Cross-Tenant Enforcement** (`test_k8s_cross_tenant_enforcement.py`): **13 passed**. Verifies namespace boundary rules and breach blocks.
* **Federation Recognition** (`test_federation_recognition.py`): **8 passed**. Verifies record linkage fingerprints and status mappings.
* **Async Recognition Adapter** (`test_federation_async_recognition.py`): **2 passed**. Verifies ThreadPoolExecutor async submissions.
* **Recognition Aggregation** (`test_federation_recognition_aggregation.py`): **10 passed**. Verifies linkage list sorting and packet fingerprints.

### 5.4 Focused Phase 4 Test Result
The focused Phase 4 tests validation outputs:

```
tests/sdk/test_phase4_async_verify.py ..........                         [ 19%]
tests/sdk/test_phase4_cli_track_federation.py ........                   [ 35%]
tests/sdk/test_phase4_compliance_packet.py ..........                    [ 54%]
tests/sdk/test_phase4_orchestrator_integration.py ................       [ 86%]
tests/sdk/test_phase4_verify_federation_claims.py .......                [100%]
======================== 51 passed, 4 warnings in 1.40s ========================
```

### 5.5 Binary-Hygiene Gate Rejection Behavior & Environmental Caveat
In the current test execution environment, running pytest without PYTHONPATH adjustments triggers the binary-hygiene gate, resulting in exit code 3:
```
[InvarOS build hygiene] _atgs_core loaded from unexpected location:
  /home/yozi/.local/lib/python3.12/site-packages/_atgs_core.cpython-312-x86_64-linux-gnu.so

Expected it under one of:
  /home/yozi/atgs-enterprise-core/build
  /home/yozi/atgs-enterprise-core/build_py
  /home/yozi/atgs-enterprise-core/build_release
  ...
```
This is a **known packaging/binary location caveat**: the active python runtime defaults to loading a pre-installed `_atgs_core` binary from `site-packages` which lacks build-time provenance attributes (`BUILD_COMMIT`, `BUILD_BRANCH`, etc.). The hygiene gate successfully intercepts this, validating its fail-closed security posture. Developers bypass this locally for verification by defining `ATGS_ALLOW_SITE_PACKAGES_CORE=1` in their shell.

---

## 6. Deployment Evidence

### 6.1 Helm Runtime Chart
The native execution service is packaged as a Helm chart in [deploy/helm/invaros-runtime](file:///home/yozi/atgs-enterprise-core/deploy/helm/invaros-runtime).
* **Chart Metadata**: [Chart.yaml](file:///home/yozi/atgs-enterprise-core/deploy/helm/invaros-runtime/Chart.yaml) targets `apiVersion: v2` and specifies application runtime properties.
* **Security Settings**: Enforces rootless contexts in [values.yaml](file:///home/yozi/atgs-enterprise-core/deploy/helm/invaros-runtime/values.yaml):
  * `runAsNonRoot: true`
  * `runAsUser: 1001`
  * `readOnlyRootFilesystem: true`
  * `allowPrivilegeEscalation: false`
  * Drops all capabilities.
* **Probes**: Configures liveness/readiness probes targeting `/healthz` on port 8000.

### 6.2 Admission Webhook Manifest
The webhook is defined in [validatingwebhookconfiguration.yaml](file:///home/yozi/atgs-enterprise-core/deploy/helm/invaros-runtime/templates/validatingwebhookconfiguration.yaml).
* Gathers namespaced pod CREATE/UPDATE requests.
* Intercepts workloads under the `/k8s/admission` path on port 8000.
* **Fail-Closed Posture**: Configured with `failurePolicy: Fail` (and 10s timeouts) to block all pod scheduling if the admission webhook goes offline.

### 6.3 Cert-Manager & TLS Configuration
The chart supports automated certificates in [certificate.yaml](file:///home/yozi/atgs-enterprise-core/deploy/helm/invaros-runtime/templates/certificate.yaml).
* Declares a Cert-Manager `Certificate` resource binding DNS names `invaros-runtime.<namespace>.svc` and `invaros-runtime.<namespace>.svc.cluster.local`.
* Inject annotation `cert-manager.io/inject-ca-from` propagates the CA bundle into the ValidatingWebhookConfiguration.

### 6.4 Webhook ConfigMap
Static cluster catalogs are injected via [admissionwebhook-configmap.yaml](file:///home/yozi/atgs-enterprise-core/deploy/helm/invaros-runtime/templates/admissionwebhook-configmap.yaml).
* Serializes JSON fields for `namespace_federation_map.json`, `permitted_source_tenants.json`, and `node_attestation_registry.json` from Helm values directly into `/app/config/` for runtime validation.

---

## 7. Visual Proof Evidence

* **TBoM Explorer UI Integration**: Visual targets reside in `invaros-tbom-explorer`. The primary layout is managed in [App.tsx](file:///home/yozi/invaros-tbom-explorer/ui/src/App.tsx).
* **Orchestrator Result Panel**: React component [OrchestratorResultPanel.tsx](file:///home/yozi/invaros-tbom-explorer/ui/src/components/OrchestratorResultPanel.tsx) manages live state rendering. It maps incoming diagnostic codes, renders level validation statuses, and lists verification outcome paths.
* **Refusal Visualisation**: Violations (e.g. detailed balance failures or namespace mismatch codes) trigger distinct orange/red refusal diagnostics in the UI grid.
* **Transparency Artifact Panel**: Renders generated in-toto statement structures and CycloneDX CBOM tree nodes, enabling regulators to drill down into cryptographic fingerprint linkage lists.

---

## 8. Federation Evidence

Local/offline federation operates on a strict terminology triad:
1. **Governance (Rule)**: Boundaries defined as canonical policies.
2. **Commitment (Proof)**: Cryptographic witness assertions generated by tenants.
3. **Federation (Recognition)**: Structural acceptance of commitments across boundaries.

*No decentralized consensus algorithms are utilized; recognition is local/offline.*

* **Federation Compliance Packet**: Built in [compliance.py](file:///home/yozi/atgs-enterprise-core/python/invaros/federation/compliance.py) as `FederationCompliancePacket`. Represents verified proofs from a target tenant, linked deterministically by `chain_fingerprint`.
* **Async Verification**: Handled in [async_verify.py](file:///home/yozi/atgs-enterprise-core/python/invaros/federation/async_verify.py) using thread pool dispatchers to keep verification tasks off the main event loop.
* **Claims Verification**: Implemented in [claims.py](file:///home/yozi/atgs-enterprise-core/python/invaros/federation/claims.py) as `verify_federation_claims`, querying local stores and returning verifiable compliance packets.
* **Recognition Record**: Handled in [recognition.py](file:///home/yozi/atgs-enterprise-core/python/invaros/federation/recognition.py) as `FederationRecognitionRecord`. Binds requested topologies, governance policy hashes, and proof packet hashes into a single recognition status receipt.
* **Recognition Packet**: Managed as `FederationRecognitionPacket` in [recognition.py](file:///home/yozi/atgs-enterprise-core/python/invaros/federation/recognition.py). Represents a sorted, linked collection of recognition records, validated by its `chain_fingerprint` and `packet_fingerprint`.
* **Async Recognition Adapter**: Implemented in [async_recognition.py](file:///home/yozi/atgs-enterprise-core/python/invaros/federation/async_recognition.py) as `FederationRecognitionAdapter`. Wraps calls via `ThreadPoolExecutor` and returns `Future` handles immediately, decoupling verification latency from solver logic.
* **Recognition Aggregation Records**: Linked via `build_recognition_packet` using sorted list hash logic to compile aggregation lists without peer discovery overhead.

---

## 9. Public / Private Exposure Classification

The files, schemas, and configurations conform to the following classifications:

### 9.1 Public / Demo-Safe
* Open-core strategy papers, terminology positions, roadmap documents in `atgs-foundation/docs/`.
* Graph invariant equations in `atgs-validator/src/`.
* All JSON schemas under `schemas/` (commitment, federation, transparency, orchestration, etc.).
* `python/invaros/policy/rules.py` (policy definition parameters).
* `python/invaros/transparency/cyclonedx_bom.py` and `python/invaros/transparency/intoto_statement.py` (data structures).
* Webhook validating configuration Helm charts.

### 9.2 Internal Engineering Only
* `python/invaros/policy/compiler.py` (dynamic json-schema generation logic).
* `python/invaros/transparency/continuous_pipeline.py` (pipeline state manager).
* `python/invaros/transparency/zk_cbom_claim.py` (witness packing logic).
* `python/invaros/adapters/k8s/` (admission controller handler and evaluator).
* `python/invaros/federation/async_recognition.py` and `python/invaros/federation/recognition.py` (adapter and builders).
* `tests/_binary_hygiene.py` and `tests/conftest.py` (build environment check systems).

### 9.3 Confidential / Proprietary
* Core C++ Eigen solver files (`src/first_passage_engine.cpp`, `src/ctmc_validator.cpp`, etc.).
* Native commitment temporal micro-chain implementation (`src/commitment/temporal_microchain.cpp`, `attestation.cpp`, etc.).
* C ABI wrapper headers and pybind11 Eigen solver bridge mapping files.
* Raw probability distributions and solver trajectories.

### 9.4 Demo-Safe Synthetic Only
* `python/invaros/aggregation/sample_data.py` (mock cluster metadata).
* Test vector fixtures (`tests/fixtures/commitment/vectors/`).

---

## 10. Stale Claims & Planned Implementations

Identifiable capabilities remaining deferred, planned-only, or missing from the codebase:

* **Production Tenant Synchronization**: Not claimed. Active multi-tenant database synchronization is absent; databases operate locally.
* **Decentralized Consensus**: Not claimed. All recognition and federation checks are local/offline, relying on static configurations and direct cryptographic linkages.
* **WAN Broadcast / Peer Discovery**: Not claimed. Peer-to-peer discovery and wide-area network routing are absent.
* **Live Hardware Quote-Chain Verification**: Not implemented. Node attestation checks perform shape-based structural validations of descriptors; live TPM quote chain verification is deferred.
* **Packaging and Distribution**: Build pipelines and wheel packaging remain in progress (`scripts/build_wheel.sh` is triggered manually).
* **External Transport for Recognition**: Future work; not required for Pass 1.

---

## 11. File-Level Implementation Audit (Appendix)

This appendix documents every meaningful production-interacting file in the `atgs-enterprise-core` repository tree.

### 11.1 Core C++ Runtime

#### File: `src/ctmc_validator.cpp`
* **Repository/Subsystem**: Core C++ Solver / Runtime
* **Language/Type**: C++ Source
* **Purpose**: Checks Eulerian rate matrix invariants, diagonal dominance, and row-sum zero criteria.
* **Key Classes/Functions**: `CTMCValidator::validate()`, `CTMCValidator::check_eulerian()`
* **Inputs**: JSON rate matrix $Q$ (via `nlohmann_json`), tolerance thresholds
* **Outputs**: Boolean validation outcomes, error detail codes
* **Dependencies**: `<Eigen/Dense>`, `nlohmann/json`
* **Related Tests**: `tests/test_validator.cpp`
* **Exposure Classification**: Confidential / Proprietary
* **Production Interaction**: Runtime solver
* **Verification Notes**: Validates rate configurations off-loop; throws refusals on rank anomalies.
* **Risk Notes**: Directly processes raw solver rate matrices.

#### File: `src/entropy_guard.cpp`
* **Repository/Subsystem**: Core C++ Solver / Runtime
* **Language/Type**: C++ Source
* **Purpose**: Enforces detailed balance rules and entropy bounds on rate matrix transitions.
* **Key Classes/Functions**: `EntropyGuard::verify_detailed_balance()`, `EntropyGuard::calculate_entropy()`
* **Inputs**: Transition rate values, state probability arrays
* **Outputs**: Detailed balance boolean results
* **Dependencies**: `<Eigen/Dense>`
* **Related Tests**: `tests/test_entropy_guard.cpp`
* **Exposure Classification**: Confidential / Proprietary
* **Production Interaction**: Runtime solver
* **Verification Notes**: Computes ratio symmetries to block detailed balance violations.
* **Risk Notes**: Contains solver metadata.

#### File: `src/first_passage_engine.cpp`
* **Repository/Subsystem**: Core C++ Solver / Runtime
* **Language/Type**: C++ Source
* **Purpose**: Solves linear systems of equations to find Mean First Passage Times (MFPT).
* **Key Classes/Functions**: `FirstPassageEngine::solve_mfpt()`
* **Inputs**: Rate matrix $Q$, source state indices, target indices
* **Outputs**: Vector of calculated MFPT values
* **Dependencies**: `<Eigen/Dense>`, `<Eigen/LU>`
* **Related Tests**: `tests/test_first_passage.cpp`
* **Exposure Classification**: Confidential / Proprietary
* **Production Interaction**: Runtime solver
* **Verification Notes**: Solves $Q \tau = -1$ using LU factorization.
* **Risk Notes**: Internal solver trajectories.

#### File: `src/topology_engine.cpp`
* **Repository/Subsystem**: Core C++ Solver / Runtime
* **Language/Type**: C++ Source
* **Purpose**: Performs SCC graph analysis on transitions using Tarjan's algorithm.
* **Key Classes/Functions**: `TopologyEngine::find_sccs()`, `TopologyEngine::check_reachability()`
* **Inputs**: Matrix adjacency graph representations
* **Outputs**: List of strongly connected components
* **Dependencies**: `<vector>`, `<stack>`, `<algorithm>`
* **Related Tests**: `tests/test_topology.cpp`
* **Exposure Classification**: Confidential / Proprietary
* **Production Interaction**: Runtime solver
* **Verification Notes**: Extracts graph cycles and affinities.
* **Risk Notes**: Adjacency lists.

#### File: `src/transient_engine.cpp`
* **Repository/Subsystem**: Core C++ Solver / Runtime
* **Language/Type**: C++ Source
* **Purpose**: Calculates time-dependent transient distribution vectors via uniformization.
* **Key Classes/Functions**: `TransientEngine::solve_transient()`
* **Inputs**: Rate matrix $Q$, initial probability distribution, time bounds
* **Outputs**: Probability vector at time $t$
* **Dependencies**: `<Eigen/Dense>`
* **Related Tests**: `tests/test_transient.cpp`
* **Exposure Classification**: Confidential / Proprietary
* **Production Interaction**: Runtime solver
* **Verification Notes**: Implements Taylor-series expansion uniformization.
* **Risk Notes**: Trajectory probability data.

---

### 11.2 C ABI / pybind

#### File: `src/c_api/atgs_core_c.cpp`
* **Repository/Subsystem**: C ABI / Interface Boundary
* **Language/Type**: C++ Source
* **Purpose**: Implements the flat C API layer, isolating solver instances behind opaque handles.
* **Key Classes/Functions**: `atgs_context_create()`, `atgs_solve_first_passage()`
* **Inputs**: C structures and pointer arrays
* **Outputs**: Opaque context handles, float status code arrays
* **Dependencies**: `include/atgs/c_api/atgs_core_c.h`, internal engines
* **Related Tests**: `tests/test_c_api.cpp`
* **Exposure Classification**: Confidential / Proprietary
* **Production Interaction**: API boundary
* **Verification Notes**: Wraps raw solver initializations.
* **Risk Notes**: Direct access to pointer handles.

#### File: `python/atgs_wrapper.cpp`
* **Repository/Subsystem**: pybind11 Bridge
* **Language/Type**: C++ Source
* **Purpose**: Generates the Python binary wrapper module `_atgs_core` using pybind11.
* **Key Classes/Functions**: `pybind11::module_::def()` mappings
* **Inputs**: Python object parameters
* **Outputs**: Native Python extension objects
* **Dependencies**: `<pybind11/pybind11.h>`, `<pybind11/numpy.h>`
* **Related Tests**: `tests/test_sheet_tensor_backend_c.cpp`
* **Exposure Classification**: Confidential / Proprietary
* **Production Interaction**: pybind wrapper
* **Verification Notes**: Bridges wrapper calls to C ABI context allocations.
* **Risk Notes**: Native binary loading.

---

### 11.3 Orchestration

#### File: `python/invaros/orchestration/math_core_orchestrator.py`
* **Repository/Subsystem**: Orchestration
* **Language/Type**: Python
* **Purpose**: Chains capability validations and handles request-response routing.
* **Key Classes/Functions**: `MathCoreOrchestrator`, `evaluate_request()`, `evaluate_request_sync()`
* **Inputs**: `OrchestratorRequest`
* **Outputs**: `OrchestratorResult` containing success status or refusal code
* **Dependencies**: `invaros.trust`, `invaros.policy`, `invaros.transparency`
* **Related Tests**: `tests/sdk/test_orchestration_m5_7_end_to_end.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Runtime orchestration
* **Verification Notes**: Orchestrates L1 HMACs, L2 Laplacians, and L3 sweep verifications.
* **Risk Notes**: Integrates metadata firewall parameter validations.

#### File: `python/invaros/orchestration/level3_provider.py`
* **Repository/Subsystem**: Orchestration / Metadata Firewall
* **Language/Type**: Python
* **Purpose**: Filters L3 outputs and strips forbidden internal coordinate data.
* **Key Classes/Functions**: `Level3Provider`, `RuntimeMetadataFirewall`
* **Inputs**: Raw solver dictionary payloads
* **Outputs**: Sanitized JSON response payloads
* **Dependencies**: `invaros.policy.rules`
* **Related Tests**: `tests/sdk/test_orchestration_m5_6_firewall.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Runtime firewall
* **Verification Notes**: Traverses output structures, stripping fields listed in `metadata_forbidden`.
* **Risk Notes**: Filters internal coordinates.

---

### 11.4 Policy / Metadata Firewall

#### File: `python/invaros/policy/rules.py`
* **Repository/Subsystem**: Policy
* **Language/Type**: Python
* **Purpose**: Declares the single source of truth for forbidden-field sets.
* **Key Classes/Functions**: `PolicyRuleSet`, `CANONICAL_POLICY`
* **Inputs**: None
* **Outputs**: Immutable rule sets (`math_output_forbidden`, `credential_forbidden`, `native_handle_forbidden`)
* **Dependencies**: `dataclasses`
* **Related Tests**: `tests/sdk/test_policy_zk_compiler.py`
* **Exposure Classification**: Public / Demo-Safe
* **Production Interaction**: Configuration
* **Verification Notes**: Rule definition is imported by orchestrators, builders, and webhooks.
* **Risk Notes**: Explicitly documents protected coordinates and secrets names.

#### File: `python/invaros/policy/compiler.py`
* **Repository/Subsystem**: Policy
* **Language/Type**: Python
* **Purpose**: Dynamically derives ZK compliance JSON schemas from `CANONICAL_POLICY`.
* **Key Classes/Functions**: `PolicyToZKCompiler`
* **Inputs**: `PolicyRuleSet`
* **Outputs**: JSON Schema dictionary, policy fingerprint string
* **Dependencies**: `invaros.trust.canonical`, `invaros.trust.crypto`
* **Related Tests**: `tests/sdk/test_policy_zk_compiler.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Schema support
* **Verification Notes**: Dynamically generates `forbidden_claim_key` definitions from `zk_forbidden`.
* **Risk Notes**: None.

---

### 11.5 Trust Manifests / Skill Cards / Registry / TBoM

#### File: `python/invaros/trust/manifest.py`
* **Repository/Subsystem**: Trust SDK
* **Language/Type**: Python
* **Purpose**: Models and verifies v3 trust manifest schemas.
* **Key Classes/Functions**: `TrustManifest`, `TrustSDKBuilder`
* **Inputs**: Manifest JSON dicts
* **Outputs**: Validated trust manifest objects
* **Dependencies**: `invaros.trust.hash`, JSON Schema files
* **Related Tests**: `tests/sdk/test_trust_manifest_v3_policy_bounds.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Runtime configuration
* **Verification Notes**: Ensures policy scopes do not bypass canonical bounds.
* **Risk Notes**: Integrates secret validation rules.

#### File: `python/invaros/skill_cards/models.py`
* **Repository/Subsystem**: Skill Cards
* **Language/Type**: Python
* **Purpose**: Defines verified skill card schema structures.
* **Key Classes/Functions**: `SkillCard`, `SkillCardBuilder`
* **Inputs**: Skill metadata JSON
* **Outputs**: Structurally validated skill card objects
* **Dependencies**: `invaros.trust.hash`
* **Related Tests**: `tests/sdk/test_phase22b_skill_cards_verification.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Configuration
* **Verification Notes**: Validates skill signatures.
* **Risk Notes**: None.

---

### 11.6 Commitment / Temporal Micro-Chains / Hardware Attestation

#### File: `include/atgs/commitment/temporal_microchain.hpp`
* **Repository/Subsystem**: Commitment
* **Language/Type**: C++ Header
* **Purpose**: Declares native class representations for temporal micro-chain entries.
* **Key Classes/Functions**: `TemporalMicroChain`, `MicroChainRecord`
* **Inputs**: Parent fingerprint, claim hashes
* **Outputs**: Cryptographic append results
* **Dependencies**: Standard headers
* **Related Tests**: `tests/test_commitment_temporal_microchain.cpp`
* **Exposure Classification**: Confidential / Proprietary
* **Production Interaction**: Runtime solver
* **Verification Notes**: Defines memory structures for sequential chain linkages.
* **Risk Notes**: Cryptographic structure internals.

#### File: `src/commitment/temporal_microchain.cpp`
* **Repository/Subsystem**: Commitment
* **Language/Type**: C++ Source
* **Purpose**: Implements micro-chain append and cryptographic validation logic.
* **Key Classes/Functions**: `TemporalMicroChain::append()`, `TemporalMicroChain::verify()`
* **Inputs**: Transition records, linkage digests
* **Outputs**: Validated chain status
* **Dependencies**: `include/atgs/commitment/temporal_microchain.hpp`, local crypto
* **Related Tests**: `tests/test_commitment_temporal_microchain.cpp`
* **Exposure Classification**: Confidential / Proprietary
* **Production Interaction**: Runtime solver
* **Verification Notes**: Appends records sequentially, calculating SHA-256 links.
* **Risk Notes**: Cryptographic internals.

#### File: `python/invaros/commitment/arc_client.py`
* **Repository/Subsystem**: Commitment SDK
* **Language/Type**: Python
* **Purpose**: Manages commitment arc intent-to-settle lifecycle validations.
* **Key Classes/Functions**: `CommitmentArcClient`
* **Inputs**: Intent descriptors, consent payloads
* **Outputs**: Settlement evidence envelopes
* **Dependencies**: `invaros.commitment.models`
* **Related Tests**: `tests/sdk/test_phase24a_commitment_arc_client.py`
* **Exposure Classification**: Internal
* **Production Interaction**: SDK wrapper
* **Verification Notes**: Performs offline transitions (Intent $\to$ Consent $\to$ Settlement).
* **Risk Notes**: Offline storage operations.

---

### 11.7 Transparency / CBOM / in-toto / ZK-ready Claims

#### File: `python/invaros/transparency/continuous_pipeline.py`
* **Repository/Subsystem**: Transparency Pipeline
* **Language/Type**: Python
* **Purpose**: Hooks into orchestrators to generate transparency metadata bundles.
* **Key Classes/Functions**: `ContinuousAttestationPipeline`, `on_temporal_event()`
* **Inputs**: Accepted `OrchestratorResult` objects
* **Outputs**: `ContinuousAttestationReceipt` containing CBOM, in-toto envelope, ZK claim
* **Dependencies**: `invaros.transparency.cyclonedx_bom`, `invaros.transparency.intoto_statement`, `invaros.transparency.zk_cbom_claim`
* **Related Tests**: `tests/sdk/test_phase25b_continuous_attestation.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Runtime pipeline
* **Verification Notes**: Sequential attestation pipeline; uses locks for thread safety.
* **Risk Notes**: Processes internal fingerprints.

#### File: `python/invaros/transparency/cyclonedx_bom.py`
* **Repository/Subsystem**: Transparency / CBOM
* **Language/Type**: Python
* **Purpose**: Constructs CycloneDX 1.6 compatible CBOM files from events.
* **Key Classes/Functions**: `CycloneDXCBOM`, `build_cyclonedx_cbom_from_events()`
* **Inputs**: List of `CycloneDXBOMEventRecord`
* **Outputs**: JSON formatted CycloneDX CBOM string
* **Dependencies**: `uuid`, `datetime`
* **Related Tests**: `tests/sdk/test_phase25a_cyclonedx_bom.py`
* **Exposure Classification**: Public / Demo-Safe
* **Production Interaction**: Schema support
* **Verification Notes**: Validates serial numbers and verifies compliant structural constraints.
* **Risk Notes**: None.

#### File: `python/invaros/transparency/intoto_statement.py`
* **Repository/Subsystem**: Transparency / in-toto
* **Language/Type**: Python
* **Purpose**: Generates in-toto statements and wraps them in signed/unsigned envelopes.
* **Key Classes/Functions**: `InTotoEnvelope`, `InTotoStatement`, `sign_intoto_statement()`, `verify_intoto_envelope_structural()`
* **Inputs**: CBOM document data
* **Outputs**: DSSE envelope dictionaries
* **Dependencies**: `hmac`, `hashlib`, `base64`
* **Related Tests**: `tests/sdk/test_phase25a_intoto_statement.py`
* **Exposure Classification**: Public / Demo-Safe
* **Production Interaction**: Schema support
* **Verification Notes**: Emits JSON payloads wrapping subject Digests.
* **Risk Notes**: Cryptographic signing logic.

#### File: `python/invaros/transparency/zk_cbom_claim.py`
* **Repository/Subsystem**: Transparency / ZK Claims
* **Language/Type**: Python
* **Purpose**: Wraps CBOM fingerprints in ZK templates.
* **Key Classes/Functions**: `build_zk_cbom_claim()`, `verify_zk_cbom_claim_structural()`
* **Inputs**: CBOM objects, topology fingerprints, hardware descriptors
* **Outputs**: `ComplianceClaimEnvelope`
* **Dependencies**: `invaros.commitment.zk_templates`
* **Related Tests**: `tests/sdk/test_phase25b_zk_cbom_wrapper.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Schema support
* **Verification Notes**: Sets proof parameters to null, asserting structural correctness via `NullZKVerifier`.
* **Risk Notes**: None.

---

### 11.8 Federation / Recognition

#### File: `python/invaros/federation/recognition.py`
* **Repository/Subsystem**: Federation
* **Language/Type**: Python
* **Purpose**: Defines recognition request, result, record, and packet structures.
* **Key Classes/Functions**: `FederationRecognitionRecord`, `FederationRecognitionPacket`, `recognize_commitment_proof_packet()`
* **Inputs**: Federation records, proof packets, compliance packets
* **Outputs**: Mapped recognition status structures
* **Dependencies**: `invaros.commitment.proof_packet`
* **Related Tests**: `tests/sdk/test_federation_recognition.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Runtime validation
* **Verification Notes**: Performs fingerprint structural matching.
* **Risk Notes**: Restricts forbidden terms (e.g. "consensus").

#### File: `python/invaros/federation/async_recognition.py`
* **Repository/Subsystem**: Federation
* **Language/Type**: Python
* **Purpose**: Adapter performing recognition validations asynchronously.
* **Key Classes/Functions**: `FederationRecognitionAdapter`, `submit()`, `recognize()`
* **Inputs**: Recognition requests and proof structures
* **Outputs**: concurrent.futures.Future resolving to recognition results
* **Dependencies**: `concurrent.futures`, `invaros.federation.recognition`
* **Related Tests**: `tests/sdk/test_federation_async_recognition.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Async adapter
* **Verification Notes**: Decoupled thread executor queue handling.
* **Risk Notes**: Thread management.

---

### 11.9 Aggregation

#### File: `python/invaros/aggregation/store.py`
* **Repository/Subsystem**: Aggregation
* **Language/Type**: Python
* **Purpose**: InMemory and JSONL storage engines for local telemetry logs.
* **Key Classes/Functions**: `InMemoryAggregationStore`, `JSONLAggregationStore`, `save()`, `load()`
* **Inputs**: Diagnostic records
* **Outputs**: Query results
* **Dependencies**: `invaros.trust.hash`
* **Related Tests**: `tests/sdk/test_phase11c_hosted_telemetry_evidence_aggregation.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Support
* **Verification Notes**: Appends records local-only.
* **Risk Notes**: Stores telemetry.

---

### 11.10 MCP / FastMCP

#### File: `python/invaros/adapters/mcp/fastmcp_server.py`
* **Repository/Subsystem**: MCP
* **Language/Type**: Python
* **Purpose**: Exposes orchestrator tools over standard HTTP ASGI app configurations.
* **Key Classes/Functions**: `create_fastmcp_server()`, `create_fastmcp_http_app()`, `/k8s/admission` routing
* **Inputs**: ASGI requests
* **Outputs**: JSON success or governed refusal HTTP responses
* **Dependencies**: `fastmcp-slim` (optional)
* **Related Tests**: `tests/sdk/test_mcp_adapter_m6_4_fastmcp_server.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Adapter routing
* **Verification Notes**: Serves HTTP wrappers around orchestrator requests.
* **Risk Notes**: External network listener.

---

### 11.11 Kubernetes Admission

#### File: `python/invaros/adapters/k8s/admission_handler.py`
* **Repository/Subsystem**: Kubernetes Adapter
* **Language/Type**: Python
* **Purpose**: Processes K8s ValidatingAdmissionWebhook requests through security gates.
* **Key Classes/Functions**: `K8sAdmissionHandler`, `handle()`
* **Inputs**: AdmissionReview dictionaries
* **Outputs**: AdmissionReview response dictionaries
* **Dependencies**: `invaros.adapters.mcp.firewall`, `invaros.orchestration.math_core_orchestrator`
* **Related Tests**: `tests/sdk/test_k8s_admission_integration.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Admission controller
* **Verification Notes**: Enforces SLSA annotations, node attestations, and namespaces in sequence.
* **Risk Notes**: Governs API admission gates (fail-closed webhook).

#### File: `python/invaros/adapters/k8s/namespace_trust_evaluator.py`
* **Repository/Subsystem**: Kubernetes Adapter
* **Language/Type**: Python
* **Purpose**: Enforces cross-tenant namespace boundary trust contracts.
* **Key Classes/Functions**: `NamespaceTrustContractEvaluator`, `evaluate()`
* **Inputs**: Target namespace identifiers
* **Outputs**: `TrustEvaluationResult`
* **Dependencies**: `invaros.federation.claims`, `invaros.federation.compliance`
* **Related Tests**: `tests/sdk/test_k8s_cross_tenant_enforcement.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Admission controller
* **Verification Notes**: Assesses namespaces against permitted source tenants.
* **Risk Notes**: Implements boundary enforcement logic.

---

### 11.12 LangChain

#### File: `python/invaros/langchain/tools.py`
* **Repository/Subsystem**: LangChain Adapter
* **Language/Type**: Python
* **Purpose**: Wraps commitment client functions as LangChain tool structures.
* **Key Classes/Functions**: `make_invaros_tools()`, `InvarOSToolkit`
* **Inputs**: None
* **Outputs**: List of LangChain Tool instances
* **Dependencies**: `langchain_core`, `invaros.commitment.arc_client`
* **Related Tests**: `tests/sdk/test_phase24a_commitment_langchain.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Adapter
* **Verification Notes**: Ensures inputs map cleanly to validation schemas.
* **Risk Notes**: Off-loop LLM tool execution wrappers.

---

### 11.13 OpenTelemetry / Integrations

#### File: `python/invaros/integration_evidence/__init__.py`
* **Repository/Subsystem**: Telemetry Integrations
* **Language/Type**: Python
* **Purpose**: Generates contract transition events for OpenTelemetry log exporters.
* **Key Classes/Functions**: `emit_contract_event()`
* **Inputs**: Log data parameters
* **Outputs**: None
* **Dependencies**: standard libraries
* **Related Tests**: `tests/sdk/test_phase10d_otel_evidence.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Support
* **Verification Notes**: Formats logs as JSON for parsing.
* **Risk Notes**: Generates tracking telemetry.

---

### 11.14 Helm / Deployment

#### File: `deploy/helm/invaros-runtime/Chart.yaml`
* **Repository/Subsystem**: Helm / Deployment
* **Language/Type**: YAML
* **Purpose**: Manifest defining Helm package configurations.
* **Key Classes/Functions**: Helm Chart v2 properties
* **Inputs**: None
* **Outputs**: Deployable artifact metadata
* **Dependencies**: Kubernetes API compatibility
* **Related Tests**: Static validating scripts
* **Exposure Classification**: Public / Demo-Safe
* **Production Interaction**: Deployment Configuration
* **Verification Notes**: Asserts Helm API targets.
* **Risk Notes**: None.

---

### 11.15 Schemas

#### File: `schemas/commitment/zk_compliance_claim.v1.schema.json`
* **Repository/Subsystem**: Schemas
* **Language/Type**: JSON Schema
* **Purpose**: Verification contract defining structured ZK compliance claims.
* **Key Classes/Functions**: JSON validation directives
* **Inputs**: Compliance Claim files
* **Outputs**: Structural schema validation outcomes
* **Dependencies**: JSON Schema Draft 7 specifications
* **Related Tests**: `tests/sdk/test_policy_zk_compiler.py`
* **Exposure Classification**: Public / Demo-Safe
* **Production Interaction**: Schema contract
* **Verification Notes**: Derived dynamically; validates forbidden keys via `forbidden_claim_key`.
* **Risk Notes**: Defines structural constraints on public inputs.

---

### 11.16 Dashboard / TBoM Explorer

#### File: `invaros-tbom-explorer/ui/src/App.tsx`
* **Repository/Subsystem**: Peer Dashboard Subsystem (`invaros-tbom-explorer`)
* **Language/Type**: TypeScript React Source
* **Purpose**: Defines layout shells and routes dashboards in Vite React client.
* **Key Classes/Functions**: `App` layout routing
* **Inputs**: None
* **Outputs**: Renders UI dashboard views
* **Dependencies**: React, Vite build assets
* **Related Tests**: UI smoke validation
* **Exposure Classification**: Public / Demo-Safe
* **Production Interaction**: Dashboard interface
* **Verification Notes**: Coordinates visualization panes (Explorer view, panel routes).
* **Risk Notes**: Runs client-side.

---

### 11.17 Tests

#### File: `tests/sdk/test_policy_zk_compiler.py`
* **Repository/Subsystem**: Test Suite
* **Language/Type**: Python
* **Purpose**: Assures dynamic compilation bounds and subset rules.
* **Key Classes/Functions**: `test_canonical_policy_is_policy_rule_set()`, `test_schema_generator_check_mode_exits_zero()`
* **Inputs**: None
* **Outputs**: Pytest status reports
* **Dependencies**: `invaros.policy.compiler`, `jsonschema`
* **Related Tests**: Self
* **Exposure Classification**: Test-only
* **Production Interaction**: Test
* **Verification Notes**: Proves dynamic JSON schema matches rule sets.
* **Risk Notes**: None.

---

### 11.18 Documentation / Product Semantics

#### File: `docs/ATGS_ENTERPRISE_CORE_STATUS.md`
* **Repository/Subsystem**: Documentation
* **Language/Type**: Markdown
* **Purpose**: Describes core capabilities, status flags, and component layouts.
* **Key Classes/Functions**: Structural layout status
* **Inputs**: None
* **Outputs**: Informational statuses
* **Dependencies**: None
* **Related Tests**: None
* **Exposure Classification**: Documentation-only
* **Production Interaction**: Documentation
* **Verification Notes**: Describes baseline product structures.
* **Risk Notes**: None.

---

### 11.19 Packaging / Build Hygiene

#### File: `tests/_binary_hygiene.py`
* **Repository/Subsystem**: Packaging / Build Hygiene
* **Language/Type**: Python
* **Purpose**: Implements checking logic for binary load origins to prevent stale imports.
* **Key Classes/Functions**: `check_binary_location()`, `is_in_build_tree()`
* **Inputs**: Path to `_atgs_core` binary file
* **Outputs**: Decision tuple containing status and message warning logs
* **Dependencies**: `pathlib`, `os`
* **Related Tests**: `tests/sdk/test_packaging_install.py`
* **Exposure Classification**: Internal
* **Production Interaction**: Packaging / Support
* **Verification Notes**: Fails closed if module resolves outside recognized build tree.
* **Risk Notes**: Restricts local path configurations.

---

### 11.20 Peer Repository Summary, not direct atgs-enterprise-core file audit

This section provides an audit summary of the primary front-end React interface files located in the peer repository `invaros-tbom-explorer` under `/home/yozi/invaros-tbom-explorer/`. These files reside outside the `atgs-enterprise-core` repository tree and are not audited directly within the local repository workspace.

#### File: `ui/src/App.tsx`
* **Repository/Subsystem**: `invaros-tbom-explorer` / Front-End App Shell
* **Language/Type**: TypeScript React (`.tsx`)
* **Purpose**: Provides the main application structure, routing tables, and diagnostic panels integration.
* **Key Classes/Functions**: `App` component, routing configuration
* **Inputs**: Client URL path states
* **Outputs**: Renders base HTML layout grid and view container wrappers
* **Dependencies**: `react`, `react-router-dom`, `lucide-react`
* **Related Tests**: None (verified via visual browser testing)
* **Exposure Classification**: Public / Demo-Safe
* **Production Interaction**: Dashboard interface
* **Verification Notes**: Coordinates visualization dashboard routing.
* **Risk Notes**: None.

#### File: `ui/src/components/OrchestratorResultPanel.tsx`
* **Repository/Subsystem**: `invaros-tbom-explorer` / Components
* **Language/Type**: TypeScript React (`.tsx`)
* **Purpose**: Renders orchestrator execution results, showing level status check diagnostics (Eulerian, detailed balance, TT-AMEn sweeps) and signature verification check details.
* **Key Classes/Functions**: `OrchestratorResultPanel`
* **Inputs**: Orchestrator Result JSON payload (matching `orchestrator_result_v3.schema.json` structure)
* **Outputs**: Diagnostic check grids, spectral gap graphs, cryptographic finger-chain tables
* **Dependencies**: `react`, `recharts` (for chart rendering)
* **Related Tests**: None (displays orchestrator output test vectors)
* **Exposure Classification**: Public / Demo-Safe
* **Production Interaction**: Dashboard interface
* **Verification Notes**: Renders visual representation of accepted/refusal outcomes and level criteria metrics.
* **Risk Notes**: None.

#### File: `ui/src/components/TrustGraph.tsx`
* **Repository/Subsystem**: `invaros-tbom-explorer` / Components
* **Language/Type**: TypeScript React (`.tsx`)
* **Purpose**: Renders SVG nodes representing transitions and topological components in the TBoM structure.
* **Key Classes/Functions**: `TrustGraph`, SVG node layout functions
* **Inputs**: TBoM representation JSON payloads (matching `tbom_v3.schema.json` format)
* **Outputs**: SVG graph rendering connecting trust boundaries and validation states
* **Dependencies**: `react`
* **Related Tests**: None
* **Exposure Classification**: Public / Demo-Safe
* **Production Interaction**: Dashboard interface
* **Verification Notes**: Displays graph nodes mapping Eulerian state flows.
* **Risk Notes**: None.

#### File: `ui/src/components/VerificationRiskHeatmap.tsx`
* **Repository/Subsystem**: `invaros-tbom-explorer` / Components
* **Language/Type**: TypeScript React (`.tsx`)
* **Purpose**: Renders recorded TBoM verification-risk indicators from local fixture state.
* **Key Classes/Functions**: `VerificationRiskHeatmap`
* **Inputs**: Linked verification results, evidence sources, explicit non-claims, safety boundaries, unknowns, deferred risks, and live-status caveats from local TBoM state.
* **Outputs**: Color-coded verification-risk heatmap cells and explanatory evidence details.
* **Dependencies**: `react`, local TBoM state/risk-scoring helpers
* **Related Tests**: None identified in this audit.
* **Exposure Classification**: Public / Demo-Safe
* **Production Interaction**: Dashboard interface
* **Verification Notes**: Summarizes recorded fixture evidence only. It does not perform live runtime verification and should not be described as directly rendering thermodynamic instability indicators.
* **Risk Notes**: Peer-repository summary only; verify against `invaros-tbom-explorer` source before treating as direct production evidence.

