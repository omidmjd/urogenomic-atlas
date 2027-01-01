# UrogenomicAtlas

An evidence-aware research atlas for human genomics, urologic disease, and male reproductive health.

## Current status: starter prototype (v0.1)
- Static responsive web interface with navigation and searchable seed gene catalogue.
- Disease domains, male infertility phenotypes, therapy classes, and authoritative data-source links.
- Green, low-contrast visual theme.
- No patient-level diagnosis, variant pathogenicity assertion, or treatment recommendation is generated.
- Seed records are illustrative and incomplete; this is **not** a comprehensive genome or disease database.

## Run locally
Open `index.html` in a modern browser. No server or dependency installation is required.

## Windows desktop package
The GitHub Actions workflow builds a Windows portable Electron package and uploads it as an artifact. Download it from the Actions run's Artifacts section. It is not an installer until a signed installer workflow is added.

## Web deployment
Enable GitHub Pages in repository Settings → Pages → Build and deployment → GitHub Actions. The deploy workflow publishes the static site on pushes to `main`.

## Planned data architecture
- Genome assembly: GRCh38; retain assembly and annotation release on every genomic coordinate.
- Gene/transcript/variant: Ensembl, NCBI, ClinVar, ClinGen.
- Disease/phenotype: OMIM and Orphanet subject to their access/licensing terms.
- Pathways: Reactome and KEGG subject to their terms.
- Drugs and evidence: FDA, EMA, ChEMBL, DrugBank (licensed access where required).
- Trials: ClinicalTrials.gov.
- Every assertion should store source, accession, version/date, evidence level, review status, and provenance.

## Evidence policy
Separate regulatory-approved/guideline-supported care from clinical trials and preclinical research. A drug's approval is indication- and jurisdiction-specific. Do not use this prototype to make clinical decisions.

## License
No license has been assigned yet. Add one only after deciding the intended reuse terms.