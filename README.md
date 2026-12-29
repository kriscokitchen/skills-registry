# KRISCO Skills Registry

Единый публичный мета-реестр версий для авторских навыков **KRISCO** (**Culture Of AI**).

Файл [`skills.json`](./skills.json) хранит **только публичные метаданные** (номер актуальной версии, дату релиза, 2–3 ключевых изменения и способ получения обновления). Исходный код закрытых/клубных навыков сюда не попадает.

## Зачем нужен единый реестр

- Работает одинаково для **открытых** (`git pull`) и **закрытых/клубных** навыков (ссылка на релиз в Culture Of AI).
- Один статичный файл без лимитов GitHub API (в отличие от `api.github.com/repos/.../releases/latest`).
- Все навыки пользователя делят один локальный кэш (`~/.cache/krisco-skills/update-cache.json`, TTL 24 часа) — максимум 1 лёгкий GET-запрос в сутки без телеметрии.

## Публикация

### Вариант 1 — отдельный публичный репозиторий GitHub (primary URL)

```bash
cd /Users/krisco/.gemini/antigravity/scratch/skills-registry
git init -b main
git add .
git commit -m "init: skills registry v1"
gh repo create kriscokitchen/skills-registry --public --source=. --push
```

После пуша реестр сразу доступен по адресу, прошитому в скиллах как primary:
`https://raw.githubusercontent.com/kriscokitchen/skills-registry/main/skills.json`

### Вариант 2 — зеркало на сайте (fallback URL)

Скопируй `skills.json` в `public/skills.json` сайта `culture-of-ai.vercel.app`. Скиллы автоматически используют `https://culture-of-ai.vercel.app/skills.json`, если GitHub raw недоступен.

## Как выкатить обновление навыка

1. Обнови версию в самом навыке (`SKILL.md` / `scripts/VERSION`) и запушь его релиз.
2. Зафиксируй релиз в реестре одной командой:

```bash
node scripts/bump.mjs taste-me 2.3.1 "Новое правило контраста" "Ускорен линтер"
git add skills.json && git commit -m "release(taste-me): v2.3.1" && git push
```

В течение 24 часов все пользователи старых версий при запуске навыка увидят короткое уведомление с новыми фичами и командой/ссылкой обновления.

## Отключение проверки у пользователя

Любой пользователь может полностью отключить проверку обновлений переменной окружения:

```bash
export KRISCO_NO_UPDATE_CHECK=1
```

## Лицензия

MIT — **KRISCO / Culture Of AI**.
