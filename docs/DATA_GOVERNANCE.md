# Data governance and scientific curation

## Scope
UrogenomicAtlas is a research and education index covering human genomic variation, urologic disease, male reproductive health, pathways, medicines and trials.

## Mandatory provenance
Every imported assertion must retain source name, accession or stable identifier, source release/version, retrieval date, genome assembly where relevant, evidence level, reviewer status and transformation history. Never silently overwrite upstream records.

## Evidence separation
1. Regulatory-approved indication: verify current FDA/EMA label, exact indication, biomarker, stage/line and jurisdiction.
2. Guideline-supported: cite guideline organization, edition and recommendation strength.
3. Clinical trial: store NCT/EudraCT identifier, phase, status, sponsor, inclusion criteria and primary outcome. Trial registration is not proof of efficacy.
4. Preclinical: label as laboratory/animal research; never display as patient treatment.
5. Gene therapy: distinguish approved product indications from investigational concepts.

## Variant interpretation
Do not infer pathogenicity from rarity, in-silico prediction, gene membership or a literature mention. Clinical variant classification should follow current ACMG/AMP and ClinGen specifications, with transcript, genome build, zygosity, inheritance, phenotype match, segregation and assay limitations recorded. VUS must not be used as the basis for clinical decisions.

## Genomic coordinates
Every coordinate must declare assembly (GRCh38 or GRCh37), chromosome naming convention, reference/alternate allele and normalization method. Liftover must preserve original coordinates and report mapping uncertainty.

## Licensing
Check terms before redistribution. OMIM, DrugBank and some commercial resources have restrictions. Prefer linking to authoritative sources or importing only permitted metadata. Do not scrape or redistribute restricted datasets.

## Clinical safety
The software is not a medical device, diagnostic service or substitute for a qualified clinician, genetic counselor or accredited laboratory. Do not upload identifiable patient data into the public demo.
