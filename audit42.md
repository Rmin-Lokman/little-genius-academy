# Release 42 — Real animal calls and responsible animal care

## Content and interaction
* 25 **new individually authored situations** in Penjaga haiwan (animal14), including cat water, rabbit hay, shade, observing birds, aquarium water, hen nests, a frightened cat, safe hamster wheel, whiskers, pond pollution, an injured wild bird, dog waste, turtle basking, turtle-light protection, spoiled food, litter, veterinary care, spilt food, bird-window collision prevention, fish overfeeding, vaccinations, wild monkeys, beehives, observing frogs and aquarium oxygen. Each has a distinct 3D-style contextual illustration in the compressed 1250px atlas, age gate, BM/EN question, one intended correct answer, two distractors, and clear separate non-scoring audio playback for choices. Art reviewed for the relevant scene; exact animal species identification uses actual photos rather than generated art.
* 16 **existing** recorded species opened progressively from age 3 in Kenal haiwan, Cari haiwan, Padan haiwan and Teka bunyi haiwan. No new wildlife audio recordings are claimed; the prior licensed source photos/audio and stable solved-history keys are retained. Older learners still have the original 500 bird species. Age 2 remains at the 24 familiar call types; introducing hundreds of rare species to toddlers is not an age-appropriate solution.
* Young animal quiz distractors are now restricted to available familiar wildlife. Generic bird and a specific bird are never competing answers to the same sound card; especially confusable common pairs are excluded at younger ages. Each sound option has a separate numbered speaker control, actual recorded call, readable name, and large target, not only a long-press gesture. 
* 103 locally stored English utterances; BM uses the existing offline Yati model. 25 art cells, 16 original photo/call offsets, not 25/16 unrelated curricular standards.

## Verified reference links (not a certification by KPM)
* Malaysian common birds: https://www.malaysia.travel/storage/files/pdf/common-birds-of-malaysia.pdf ; MyBIS https://www.mybis.gov.my/sp/21527 (zebra dove), https://www.mybis.gov.my/sp/20688 (oriental pied hornbill), https://www.mybis.gov.my/sp/22053 (black-naped oriole); Malaysian Bird Report, Sept 2024 and Sept 2025 garden-bird articles; existing original recording licenses in source22.html.
* Animal welfare: https://www.rspca.org.uk/adviceandwelfare/pets/rodents/hamsters/behaviour ; https://education.rspca.org.uk/en/web/rspca/adviceandwelfare/pets/rabbits/diet ; https://www.rspca.org.uk/adviceandwelfare/pets/fish/diet ; https://www.rspca.org.uk/adviceandwelfare/pets/fish/environment .
* Malaysia: https://www.wildlife.gov.my/soalan-lazim-gangguan-hidupan-liar/ (do not feed macaques); https://www.turtleconservationsociety.org.my/wp-content/uploads/Turtles-of-Malaysia.pdf (lights and turtle encounter guidance). Additional formal curriculum and educator review remains outstanding. Topic links are not an endorsement.

## Local QA
qa/animal42.cjs: 320 care age/language-card checks, 3,546 sound age/language-card checks, all 16 media offset signatures, 103 English clip offsets; stable IDs and basic age counts checked.
qa/answers35.cjs: 992,046 age-language-card instances across 1,534 eligible bank states, zero automated errors. This checks implemented assertions, not a manual certification of every answer.
Version 41's complete GitHub offline Chromium and WebKit workflow succeeded: https://github.com/rmin-lokman/little-genius-academy/actions/runs/52996237853 .
Version 42 CI adds 66 care layouts and 42 curated-bird layouts, actual offline photo loads, art decoding, target sizes and non-scoring listening controls. The separate full offline audio suite decodes the stored clips. Physical iPhone/iPad validation remains pending; the real-device browser is not available locally.

## Basic bank counts
|Game|Age 2|Age 3|Age 4|Age 5|Age 6|Age 7|Age 10|
|---|---:|---:|---:|---:|---:|---:|---:|
|Kenal haiwan|64|69|73|76|79|80|563|
|Cari haiwan|75|80|84|87|90|91|575|
|Teka bunyi haiwan|24|29|33|36|39|40|524|
|Padan haiwan|—|—|81|84|87|88|572|
|Penjaga haiwan|—|75|81|85|89|90|592|

These are distinct stored fact identifiers, not proof of 500 semantically distinct questions or individual art for every offered age. Art for the sound-identification cards remains genuine photographic reference media to prevent incorrect species recognition. Further authoring, curation, art, offline hardware validation and educator review remain necessary.

### Release 42b corrective patch
The initial WebKit CI failed because local quota simulation had modified the production worker before upload. Removed the test-only monkey patch, bumped the cache key, and made the injection explicitly CI-only with a duplicate guard. Original asset contents and question IDs are unchanged. Re-run independent offline QA to verify.
