# Rika playable world

Based on https://github.com/brunosimon/folio-2025 (MIT, license in public/world/BRUNO-MIT-LICENSE.md).
The complete original driving engine, environment and project exhibit assets are preserved.
Original project exhibits are labeled as reference examples, not Rika's work.

Local source: sibling directory rika-bruno-world. Apply rika-customization.patch to the upstream source,
run npm ci and npm run build, then copy dist into public/world. Vite base must remain ./.
Build-time environment: VITE_SERVER_URL empty, VITE_GAME_PUBLIC=1, VITE_COMPRESSED=1,
VITE_WHISPERS_COUNT=30; VITE_MUSIC and VITE_LOG empty. Multiplayer is not connected.

Chinese localization: copy ChineseTextures.js into sources/Game before building after applying the patch. All UI and exhibit descriptions are localized; device keys and library names remain unchanged.
