# Telegram Digest Generator - Istruzioni

Ho creato lo script Python per generare il digest Telegram dai video di YouTube.
Poiché sembra che Python non sia configurato sul tuo sistema, ecco i passaggi per farlo funzionare.

## File Creati
- **digest_generator.py**: Lo script principale.
- **videos.json**: Dati di esempio per testare subito lo script senza chiamare veramente YouTube.
- **.env.example**: Template per inserire la tua Google API Key.

## Come Eseguire

### 1. Installa Python
Se non hai Python, scaricalo e installalo da [python.org](https://www.python.org/downloads/).
> **Importante**: Durante l'installazione, spunta la casella **"Add Python to PATH"**.

### 2. Installa le librerie
```bash
pip install -r requirements.txt
```

### 3. Configura la API Key
1. Rinomina il file `.env.example` in `.env`.
2. Apri `.env` con un editor di testo.
3. Incolla la tua Google API Key dopo `GOOGLE_API_KEY=`.
   *(Se non ne hai una, puoi ottenerla gratuitamente su [Google AI Studio](https://aistudio.google.com/))*

### 4. Esegui lo Script
Esegui il comando:
```bash
python digest_generator.py
```

## Risoluzione Problemi Note
Se ricevi un errore 404 sui modelli, lo script è già configurato per cercare automaticamente modelli più recenti come `gemini-2.0-flash` o `gemini-2.5-flash`, che spesso sono gli unici disponibili per nuove API Key.

## Risultato Atteso
Lo script leggerà i feed RSS dei canali in `channels.json`, selezionerà i video di OGGI, userà Gemini per analizzarli, e stamperà il digest.

## Come aggiungere Canali
Modifica il file `channels.json` aggiungendo oggetti con:
- `name`: Nome del canale (per tuo riferimento)
- `id`: L'ID del canale YouTube (es. `UCRN7aR_C_bM2W79qN957Mng`).
  *(Puoi trovare l'ID nel source della pagina del canale o cercando online)*

```text
📌 *Nuovi video trovati oggi*

🎮 *MSFS2024*
• Microsoft Flight Simulator 2024 - Official Trailer – Breve descrizione... 🔗 Link

🧩 *Addon MSFS2024*
• PMDG 737 for MSFS2024 - Full Review – Review addon... 🔗 Link

...
```

Se non inserisci la key, lo script userà una modalità "mock" di fallback per dimostrare che la logica di classificazione funziona.

## Automazione
Ho configurato un'attività pianificata chiamata **"YouTubeDigestDaily"** che esegue lo script ogni mattina alle **08:00**.

### Gestione Automazione
- **File di log**: `digest_log.txt` (nella cartella del progetto) contiene l'output di ogni esecuzione. Controllalo se qualcosa non va.
- **Esecuzione Manuale**: Puoi fare doppio click su `run_digest.bat` per lanciare il processo e salvare il log.
- **Modifica Orario**: Apri "Utilità di Pianificazione" (Task Scheduler) su Windows, cerca "YouTubeDigestDaily" e modifica l'attivazione.
## Setup Cloud (GitHub Actions)

### 1. Crea il Bot Telegram
Per ricevere il messaggio sul telefono, ti serve un Bot.
1. Cerca **@BotFather** su Telegram.
2. Scrivi `/newbot` e segui le istruzioni.
3. Otterrai un **TOKEN** (es. `123456789:ABCdef...`). Conservalo.
4. Cerca **@userinfobot** su Telegram per scoprire il tuo **Chat ID** numerico.
5. Invia un messaggio qualunque al tuo nuovo bot per "attivarlo".

### 2. Carica su GitHub
1. Crea una nuova repository privata su GitHub.
2. Carica tutti i file del progetto (puoi usare l'interfaccia web o git).
3. Vai su **Settings > Secrets and variables > Actions**.
4. Aggiungi i seguenti "New Repository Secret":
   - `GOOGLE_API_KEY`: La tua chiave di Gemini.
   - `TELEGRAM_BOT_TOKEN`: Il token datoti da BotFather.
   - `TELEGRAM_CHAT_ID`: Il tuo ID numerico.

Fatto! GitHub eseguirà lo script ogni mattina alle 08:00 (l'orario può variare leggermente nella coda gratuita).
