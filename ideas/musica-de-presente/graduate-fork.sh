#!/usr/bin/env bash
# Cria o repositório privado do produto a partir do core e abre a PR do dossiê.
# DRY_RUN=1 monta e commita tudo numa pasta temporária, sem criar nem enviar nada.
set -euo pipefail

SLUG=musica-de-presente
OWNER=guilhermebittelbrunn
NAME=singmylove
REPO="$OWNER/$NAME"
DRY_RUN="${DRY_RUN:-0}"
TRAILER="Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>"

WORK=$(mktemp -d "${TMPDIR:-/tmp}/$NAME.XXXXXX")
echo "Pasta temporária: $WORK"

if [ "$DRY_RUN" != 1 ] && gh repo view "$REPO" >/dev/null 2>&1; then
    if [ -n "$(git ls-remote "https://github.com/$REPO.git")" ]; then
        echo "O repositório $REPO já tem conteúdo. Nada foi alterado." >&2
        exit 1
    fi
fi

if [ -z "${IDEA_DIR:-}" ]; then
    gh repo clone "$OWNER/idea-lab" "$WORK/idea-lab" -- -q --depth 1 --branch "idea/$SLUG"
    IDEA_DIR="$WORK/idea-lab/ideas/$SLUG"
fi

gh repo clone "$OWNER/agent-board" "$WORK/agent-board" -- -q --depth 1
git clone -q --branch main "https://github.com/$OWNER/next-boilerplate.git" "$WORK/$NAME"
cd "$WORK/$NAME"
git remote rename origin upstream
git remote add origin "https://github.com/$REPO.git"
git switch -q -c docs/product-dossier

mkdir -p docs/product/research
cp "$IDEA_DIR/kickoff.json" docs/product/
cp -R "$IDEA_DIR/screens" docs/product/screens
cp -R "$IDEA_DIR/founder" founder
for file in idea variants triage market pricing seo brand simulation decision; do
    if [ -f "$IDEA_DIR/$file.md" ]; then
        cp "$IDEA_DIR/$file.md" docs/product/research/
    fi
done
if [ -d "$IDEA_DIR/simulation" ]; then
    cp -R "$IDEA_DIR/simulation" docs/product/research/simulation
fi
node scripts/kickoff/server.mjs --render

git add docs/product
# O core ignora founder/; o fork é privado, então o dossiê entra versionado.
git add -f founder
git commit -q -m "docs(product): add idea dossier" -m "$TRAILER"

node "$WORK/agent-board/kit/apply.mjs" "$WORK/$NAME"
if grep -q "^name: *next-boilerplate" .kanban/board.yml; then
    sed -i.bak "s/^name: *next-boilerplate.*/name: $NAME/" .kanban/board.yml
    rm .kanban/board.yml.bak
fi
git add -A
if ! git diff --cached --quiet; then
    git commit -q -m "chore(claude): set up agent-board for the product" -m "$TRAILER"
fi

git log --oneline -3
git diff --stat main...HEAD | tail -1
grep -n "^name:" .kanban/board.yml || true

if [ "$DRY_RUN" = 1 ]; then
    echo "DRY_RUN: nada foi criado no GitHub."
    exit 0
fi

gh repo view "$REPO" >/dev/null 2>&1 || gh repo create "$REPO" --private
git push -u origin main
git push -u origin docs/product-dossier
gh pr create --repo "$REPO" --base main --head docs/product-dossier \
    --title "docs(product): import idea dossier" \
    --body "Dossiê da SingMyLove, aprovada com nota 26 de 35 (mínimo 25). Plano lucrativo nos dois mercados, com US\$ 15,60 de margem por venda nos EUA e US\$ 3,81 no Brasil. Pontos fracos: cerca de US\$ 23 por cliente no ano e a marca ainda não conferida nos EUA (USPTO) nem no México (IMPI).

🤖 Generated with [Claude Code](https://claude.com/claude-code)"
echo "Repositório: https://github.com/$REPO"
