#!/usr/bin/env bash
# Creates the private repository of a graduated idea from the core, with `main` and `production`.
# A person runs it: the agent-board refuses pushes to protected branches in every repository.
#
# Usage: bash scripts/new-product-repo.sh <owner>/<name>
set -euo pipefail

REPO="${1:-}"
CORE_URL="${CORE_URL:-https://github.com/guilhermebittelbrunn/next-boilerplate.git}"

if [[ ! "$REPO" =~ ^[A-Za-z0-9][A-Za-z0-9-]*/[a-z0-9][a-z0-9-]*$ ]]; then
    echo "Uso: bash scripts/new-product-repo.sh <dono>/<nome-em-kebab-case>" >&2
    exit 1
fi
REPO_URL="${REPO_URL:-https://github.com/$REPO.git}"

if gh repo view "$REPO" >/dev/null 2>&1; then
    HEADS=$(git ls-remote --heads "$REPO_URL")
    if [[ "$HEADS" == *refs/heads/main* && "$HEADS" == *refs/heads/production* ]]; then
        echo "$REPO já tem main e production. Nada foi alterado."
        exit 0
    fi
    if [ -n "$HEADS" ]; then
        echo "$REPO já tem conteúdo, mas sem main e production. Nada foi alterado." >&2
        exit 1
    fi
else
    gh repo create "$REPO" --private
fi

WORK=$(mktemp -d "${TMPDIR:-/tmp}/new-product.XXXXXX")
trap 'rm -rf "$WORK"' EXIT
git clone --quiet --single-branch --branch main "$CORE_URL" "$WORK/core"
git -C "$WORK/core" push --quiet "$REPO_URL" main:main main:production
gh repo edit "$REPO" --default-branch main

echo "Pronto: https://github.com/$REPO, com main e production."
echo "Responda as perguntas da Graduação no board para ela continuar."
