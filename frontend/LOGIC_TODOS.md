# LOGIC_TODOS.md

## 1. Persistenza dell'immagine estratta da un URL
- **Descrizione:** il backend espone `POST /api/items/extract` e può restituire `imageUrl`, ma il flusso attuale di creazione/modifica di un item non accetta né salva `imageUrl` nel record `items`.
- **Stato attuale:** il frontend mostra le immagini quando `imageUrl` è già presente e permette il caricamento manuale di JPEG/PNG tramite l'endpoint `/items/{id}/image`.
- **Motivo:** il DTO `ItemCreateRequest` / `ItemUpdateRequest` e il service `ItemService` non prevedono la persistenza dell'URL immagine estratto.
- **Dipendenza:** backend + database.

## 2. Importazione automatica dei dati dal link nel form
- **Descrizione:** il backend dispone dell'endpoint `/api/items/extract` per estrarre nome, prezzo, URL, immagine, brand e modello da una pagina pubblica.
- **Stato attuale:** il form salva il campo URL, ma non presenta un flusso UI per eseguire l'estrazione automatica e precompilare i campi.
- **Motivo:** l'integrazione richiede una decisione UX e la gestione esplicita dei dati estratti prima del salvataggio.
- **Dipendenza:** frontend + endpoint backend già esistente.

## 3. Regola password lato backend
- **Descrizione:** il frontend richiede almeno 8 caratteri, un numero e un carattere speciale durante la registrazione.
- **Stato attuale:** il backend `RegisterRequest` applica attualmente `@Size(min = 8, max = 255)`, senza imporre numero e carattere speciale.
- **Motivo:** la regola più restrittiva è presente nel flusso UI, ma non è ancora replicata nella validazione server-side.
- **Dipendenza:** backend / `RegisterRequest`.
