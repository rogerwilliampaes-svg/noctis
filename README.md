# NOCTIS

> **Reconstrução do zero (v0.1)** — os arquivos do projeto original foram perdidos
> quando o autor perdeu acesso à máquina antiga. Este repositório é uma nova
> implementação da mesma ideia, não uma recuperação do código anterior.

Aplicação web pessoal de produtividade e conhecimento: tarefas, notas, estudos,
pomodoro e projetos — tudo salvo localmente no navegador (`localStorage`), sem conta e sem servidor.

## Funcionalidades (implementadas e testadas)
- [x] Dashboard com relógio em tempo real e estatísticas (tarefas abertas/concluídas/atrasadas, projetos, notas, minutos de estudo)
- [x] Tarefas: criar, concluir, remover, prioridade (baixa/média/alta), prazo e vínculo com projeto
- [x] Notas: criar, remover, categorias (geral, estudo, conhecimento, ideia), tags e busca
- [x] Central de estudos: tópicos, disciplina e minutos; marcar concluído
- [x] Pomodoro: foco 25 min, pausa 5 min, pausa longa 15 min, ciclos contados
- [x] Projetos: criar/remover com progresso das tarefas; links rápidos do workspace
- [x] Backup: exportar e importar o banco completo em JSON (com validação)
- [x] Persistência local com fallback seguro para dado corrompido

### Ainda não implementado (roadmap honesto)
- [ ] Editor de notas com edição inline (hoje: criar/remover/buscar)
- [ ] Calendário mensal interativo (dashboard mostra a data atual)
- [ ] Histórico de atividades na UI

## Como executar
Pré-requisito: Python 3 (ou qualquer servidor estático). Sem `npm install` — não há dependências.

```bash
git clone https://github.com/rogerwilliampaes-svg/noctis.git
cd noctis
npm start          # ou: python3 -m http.server 8000
# abra http://localhost:8000
```

## Testes
```bash
npm test           # node --test tests/services.test.js (sem dependências)
```

## Estrutura
```text
noctis/
├── index.html
├── css/main.css
├── js/
│   ├── core/store.js        # estado + persistência + notificação
│   ├── services/            # tarefas, notas, projetos, estudos, pomodoro, backup
│   ├── storage/storage.js   # adapter localStorage/memória + esquema v1
│   ├── ui/app.js            # views
│   └── utils/               # ids, datas
├── tests/services.test.js
└── docs/arquitetura.md
```

## Tecnologias
HTML · CSS · JavaScript (ES modules, sem build) · Node.js (apenas para os testes)

## Licença
Uso pessoal. Licença formal a definir pelo autor antes de uso público amplo.
