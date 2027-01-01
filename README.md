# UrogenomicAtlas

Persian-first, offline-capable research atlas for urologic oncology and male reproductive genomics.

## Current curated catalogue
- 77 curated gene records (expanded research seed; not exhaustive)
- 10 disease / phenotype groups
- 14 molecular pathways
- 4 evidence-status groups

This is a curated starter catalogue, **not** a complete annotation of all human genes or a clinical decision-support system. Gene membership alone does not establish pathogenicity, diagnosis, prognosis, or treatment eligibility.

## Run
- **Web:** open `index.html` or deploy with GitHub Pages.
- **Windows:** the Windows Actions workflow builds a portable Electron executable. Download the `UrogenomicAtlas-Windows` artifact from a successful run.
- `data-catalog.js` is generated from the JSON catalog and bundled for reliable `file://` and offline use. When editing JSON, regenerate this bundle.

## Evidence and governance
Verify records against current NCBI Gene, ClinVar, ClinGen, OMIM, Orphanet, Reactome, ClinicalTrials.gov, FDA and EMA releases. Authorization is indication-, biomarker-, line-, date- and jurisdiction-specific. Trial and preclinical approaches are not established care. See [DATA_GOVERNANCE.md](docs/DATA_GOVERNANCE.md).

No patient upload or backend is required. Never commit identifiable patient data to this public repository.
