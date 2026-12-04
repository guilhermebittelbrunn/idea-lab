#!/usr/bin/env bash
# Prepara o ambiente de nuvem (tarefa agendada do Claude Code) para rodar as etapas do idea-lab.
# O idea-lab não tem app nem dependências: só Node 22 (gerador do kickoff), Python 3 (scripts das
# skills founder-*, só biblioteca padrão) e o gh (só no /graduate).
set -euo pipefail

node --version
python3 --version
if ! command -v gh >/dev/null 2>&1; then
    echo "gh não encontrado: o /graduate não roda neste ambiente." >&2
fi
