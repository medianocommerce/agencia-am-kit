#!/usr/bin/env python3
# PreToolUse en Edit|Write: no se escribe en .env ni en archivos de claves (regla 2 de CLAUDE.md).
import json, sys, os
d = json.load(sys.stdin); p = (d.get('tool_input') or {}).get('file_path', '') or ''
n = os.path.basename(p).lower()
if n.startswith('.env') or n.endswith(('.pem', '.key')) or 'secret' in n or 'credencial' in n:
    print(f'Bloqueado: {p} guarda claves. Las claves viven como secretos de Supabase o en .env, y no las escribe Claude.', file=sys.stderr); sys.exit(2)
