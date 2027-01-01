# UrogenomicAtlas

Persian-first research prototype for human genomics, urologic disease and male infertility.

- Responsive RTL web interface; searchable curated seed catalogue.
- GRCh38 framework; 32 illustrative genes, selected phenotypes, pathways and therapy categories.
- Experimental gene therapy and germline editing explicitly separated from established care.
- Not a clinical diagnostic or treatment decision system; records are incomplete and require source-level verification.

## Web
Open `index.html` locally. GitHub Pages workflow deploys the static app after Pages is enabled in repository settings.

## Windows
Electron wrapper: `electron/main.cjs`. On Windows with Node.js 20+: `npm install && npm run dist:win`. GitHub Actions builds a Windows NSIS installer and uploads it as an artifact.

## Planned integrations
Ensembl, NCBI, ClinVar, ClinGen, OMIM, Orphanet, Reactome, KEGG, ClinicalTrials.gov, FDA and EMA. Imported data must preserve accession, release, date, license, assembly, transcript and evidence provenance.

## Evidence policy
Approval is indication- and jurisdiction-specific. Separate regulatory-approved/guideline-supported care, clinical trials and preclinical research. Never infer pathogenicity from gene membership alone.
