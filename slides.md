---
theme: seriph
background: https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2400
title: Proposition de stack de monitoring
info: |
  ## Stack de monitoring — proposition
  Vision unifiée et actionnable sur l'infra AWS + workloads + sécurité.
  Méthode Why ? / What ? / How ?
class: text-center
transition: slide-left
mdc: true
---

# Un monitoring solide, de bout en bout

### Proposition de stack — infra · workloads · sécurité · produit

<div class="opacity-70 mt-6 text-lg">
Une vision <strong>unifiée</strong> et surtout <strong>actionnable</strong> :<br>
les bonnes alertes, au bon endroit, sans bruit.
</div>

<div class="abs-br m-6 opacity-50 text-sm">
Méthode : Why ? → What ? → How ?
</div>

<!--
À DIRE :
« Merci d'être là. L'objectif de ces 30 minutes, c'est de vous proposer une direction pour superviser
toute notre infrastructure et nos applications — et surtout de la valider ensemble.

Je ne vais pas vous noyer dans la technique. Je vais suivre un fil simple, en trois temps :
POURQUOI on s'en occupe maintenant, QUOI on veut superviser, et COMMENT on le met en place.

Un mot clé reviendra tout le temps : "actionnable". Le but n'est pas d'avoir plus de courbes,
c'est d'avoir les bonnes alertes, au bon endroit, et qu'on sache quoi faire quand elles sonnent. »

Respirer, enchaîner sur la slide suivante.
-->

---
layout: center
class: text-center
---

# En une phrase

<div class="text-2xl leading-relaxed mt-4">
On <span v-mark.underline.orange>supervise bien ce qui tourne chez nous</span>,<br>
mais on a des <span v-mark.circle.red="1">angles morts</span> là où ça compte :<br>
la <strong>disponibilité de l'API & des collecteurs côté client</strong>,<br>
le <strong>volume de données qu'on reçoit</strong>, et la <strong>santé temps réel de Kestra</strong>.
</div>

<div v-click class="mt-10 opacity-80 text-lg">
👉 Le but : passer du <em>constat a posteriori</em> à la <strong>détection proactive</strong>.
</div>

<!--
À DIRE (avant clic) :
« Si je devais résumer la situation en une phrase : on supervise plutôt bien ce qui tourne chez nous,
sur notre propre infra. Mais on a des angles morts précisément là où ça fait mal —
la disponibilité de l'API et des collecteurs chez le client, le volume de données qu'on reçoit
— est-ce qu'on a bien tout reçu — et la santé de Kestra en temps réel. »

[click] « Donc l'idée directrice de toute la proposition tient ici :
on veut arrêter de constater les problèmes après coup, et passer à de la détection proactive.
Savoir avant le client. C'est ça qu'on cherche à acheter. »
-->

---
layout: section
---

# 1 · Why ?
### Pourquoi on s'en occupe maintenant

<!--
À DIRE :
« Commençons par le pourquoi. Pourquoi maintenant, et qu'est-ce qui nous manque concrètement. »
Slide de transition — courte, on enchaîne.
-->

---

# Why · Les angles morts d'aujourd'hui

<div grid="~ cols-2 gap-6" class="mt-4">

<div class="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
<div class="text-xl mb-1">🛰️ API & collecteurs client</div>
<div class="opacity-80 text-sm">Si l'API est injoignable ou si un collecteur tombe, <strong>on n'est pas alertés</strong> ; on l'apprend par le client. <strong>Détectable de notre côté</strong> (heartbeat), sans accès à l'infra client.</div>
</div>

<div class="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30">
<div class="text-xl mb-1">📦 Volume d'ingestion non suivi</div>
<div class="opacity-80 text-sm">On ne sait pas si on a reçu <strong>le volume attendu</strong>. Une chute soudaine d'ingestion passe inaperçue jusqu'à ce que ça remonte.</div>
</div>

<div class="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30">
<div class="text-xl mb-1">⏱️ Santé de Kestra en temps réel</div>
<div class="opacity-80 text-sm">Les dashboards montrent <strong>la veille</strong>, pas le live. Pas de vue des flows zombies / en file, ni de la dérive des durées.</div>
</div>

<div class="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
<div class="text-xl mb-1">🧭 Pas de point d'entrée unique</div>
<div class="opacity-80 text-sm">Infos éparpillées (AWS, Elastic, Kestra). Les dashboards ne sont <strong>pas dans la routine</strong>, l'investigation est lente.</div>
</div>

</div>

<!--
À DIRE :
« Voici les quatre angles morts. Ce ne sont pas des hypothèses : ça sort des échanges avec les équipes.

En rouge, le plus risqué — l'API et les collecteurs côté client. Aujourd'hui, si notre API est injoignable
ou qu'un collecteur tombe chez un client, on n'a pas d'alerte. On l'apprend par le client. Pour une boîte
qui vend un service, c'est le point qui m'inquiète le plus.

(Si on me demande "mais le client nous laissera-t-il superviser son collecteur ?" : pas besoin de son accord.
Le collecteur, c'est notre logiciel, et il nous envoie déjà des données. On détecte le silence DE NOTRE CÔTÉ
via un battement de cœur — le collecteur dit "je suis vivant" sur le canal qu'il utilise déjà. Zéro accès à
l'infra client. On détecte le symptôme, pas la cause — mais c'est suffisant pour réagir avant le client.)

En orange, deux dérives silencieuses. D'abord le volume d'ingestion : on ne suit pas si on reçoit
le volume attendu, donc une chute brutale passe inaperçue. Ensuite Kestra : nos tableaux de bord montrent
ce qui s'est passé hier, pas l'état en temps réel — donc les flows bloqués ou qui s'allongent, on ne les voit pas venir.

En bleu, le problème transverse : l'information est éparpillée entre AWS, Elastic et Kestra.
Résultat, personne ne va voir les dashboards au quotidien et l'investigation est lente. »

Pointer du doigt la case rouge en insistant : c'est le fil conducteur des quick wins plus tard.
-->

---

# Why · Ce que ça nous coûte

<div grid="~ cols-3 gap-6" class="mt-8">

<div v-click class="text-center p-6 rounded-lg border border-main">
<div class="text-5xl mb-3">😬</div>
<div class="font-bold text-lg">Qualité de service</div>
<div class="opacity-70 text-sm mt-2">On est réactifs au lieu d'être proactifs. Le client détecte avant nous.</div>
</div>

<div v-click class="text-center p-6 rounded-lg border border-main">
<div class="text-5xl mb-3">🛡️</div>
<div class="font-bold text-lg">Risque sécurité</div>
<div class="opacity-70 text-sm mt-2">Détection sécu en mode post-mortem. Des scénarios redoutés ne lèvent pas d'alerte temps réel.</div>
</div>

<div v-click class="text-center p-6 rounded-lg border border-main">
<div class="text-5xl mb-3">💸</div>
<div class="font-bold text-lg">Coût qui dérive</div>
<div class="opacity-70 text-sm mt-2">Elastic coûte cher et grossit ; les index ne sont plus maîtrisés.</div>
</div>

</div>

<div v-click class="mt-10 text-center text-lg opacity-80">
Trois risques distincts — <strong>service</strong>, <strong>sécurité</strong>, <strong>budget</strong> — qui pointent vers le même besoin.
</div>

<!--
À DIRE (avant clic) :
« Ces angles morts, concrètement, ça nous coûte sur trois plans. »

[click] (carte Qualité de service) « Premier coût : la qualité de service. On subit, on est réactifs.
Quand le client détecte le problème avant nous, on perd en crédibilité. »

[click] (carte Sécurité) « Deuxième coût : la sécurité. Aujourd'hui notre détection est surtout post-mortem —
on regarde les logs après. Or on a une liste de scénarios redoutés qui, pour l'instant, ne déclenchent pas
d'alerte en temps réel. »

[click] (carte Coût) « Troisième coût, et c'est le plus parlant pour le budget : Elastic coûte cher,
le volume grossit, et on ne maîtrise plus bien les index. »

[click] (ligne finale) « Le point important : ce sont trois risques différents — service, sécurité, budget —
mais ils pointent tous vers le même besoin. C'est ça qui rend l'investissement rentable. »
-->

---
layout: center
class: text-center
---

# Why · L'objectif

<div class="text-3xl leading-relaxed mt-6">
Une vision <span v-mark.orange="1">unifiée</span> et <span v-mark.orange="1">actionnable</span><br>
de toute l'infra et des workloads.
</div>

<div v-click class="mt-10 grid grid-cols-3 gap-4 text-base">
  <div class="p-3 rounded bg-green-500/10">✅ <strong>Alertes pertinentes</strong><br><span class="opacity-70 text-sm">pas de bruit</span></div>
  <div class="p-3 rounded bg-green-500/10">✅ <strong>Un seul endroit</strong><br><span class="opacity-70 text-sm">pour investiguer</span></div>
  <div class="p-3 rounded bg-green-500/10">✅ <strong>Proactif</strong><br><span class="opacity-70 text-sm">on sait avant le client</span></div>
</div>

<!--
À DIRE (avant clic) :
« Donc l'objectif tient en deux mots, que vous allez réentendre : unifié et actionnable.
Unifié, parce qu'on veut un seul endroit pour regarder. Actionnable, parce que chaque signal doit
amener une décision. »

[click] (les 3 cartes apparaissent) « Très concrètement, on vise trois choses :
des alertes pertinentes — donc sans bruit, sinon plus personne ne les lit ;
un seul endroit pour investiguer ; et de la proactivité — on sait avant le client.
Si on a ces trois-là, on a réussi. »
-->

---
layout: section
---

# 2 · What ?
### Ce qu'on veut superviser

<!--
À DIRE :
« On passe au QUOI : qu'est-ce qu'on met sous surveillance, concrètement. »
Transition courte.
-->

---

# What · Quatre piliers

<div grid="~ cols-2 gap-5" class="mt-4 text-sm">

<div class="p-4 rounded-lg border border-main">
<div class="text-lg font-bold mb-2">🏗️ Infra AWS</div>
EKS (control plane, nodegroups, Karpenter) · RDS (CPU, IOPS, <em>replication lag</em>) · S3 (latence, erreurs, volumétrie) · ALB · NAT · <strong>coûts</strong>
</div>

<div class="p-4 rounded-lg border border-main">
<div class="text-lg font-bold mb-2">⚙️ Workloads</div>
Kestra (flows bloqués, durée, taux d'échec) · Datalytics · Keycloak · Retool (post-migration) · jobs CI/CD
</div>

<div class="p-4 rounded-lg border border-main">
<div class="text-lg font-bold mb-2">🛡️ Sécurité & SIEM</div>
GuardDuty · anomalies IAM · sign-in M365 critiques · <strong>SIEM Elastic existant</strong> (Entra ID, rétention 1 an) à conserver & compléter
</div>

<div class="p-4 rounded-lg border border-main">
<div class="text-lg font-bold mb-2">📈 Business / produit</div>
Disponibilité API · latence p95 / p99 · taux d'erreur 5xx · <strong>volume de données reçu (vs attendu)</strong>
</div>

</div>

<div v-click class="mt-5 p-3 rounded-lg bg-gray-500/10 border border-gray-400/30 text-center text-sm">
🚧 <strong>Hors cœur de cette proposition</strong> : la qualité / cohérence <em>sémantique</em> de la donnée (data observability) — chantier adjacent, à cadrer séparément avec l'équipe data.
</div>

<!--
À DIRE (avant clic) :
« On couvre quatre piliers. Je ne vais pas tout lire — juste l'esprit de chacun.

En haut à gauche, l'infra AWS : nos briques techniques — Kubernetes, les bases de données, le stockage,
les répartiteurs de charge, et les coûts cloud.

En haut à droite, nos applications : Kestra qui orchestre nos traitements, Datalytics, Keycloak pour
l'authentification, Retool une fois migré, et les jobs de déploiement.

En bas à gauche, la sécurité. Point important : on conserve et on complète l'existant Elastic —
notamment les logs Entra ID gardés un an. On ne jette rien de ce qui a été fait.

En bas à droite, le niveau produit : nos API tiennent-elles, sont-elles rapides, et a-t-on reçu
le volume de données attendu. »

[click] (encadré du bas) « Un point de cadrage important : je borne volontairement le périmètre.
On supervise la disponibilité et le volume — ça, c'est du monitoring. En revanche, la qualité et la
cohérence métier de la donnée — savoir si un -20 % est légitime — c'est une autre discipline, la
data observability. C'est un chantier adjacent, à cadrer avec l'équipe data : je le note, mais ce n'est
pas le cœur de cette proposition. »
-->

---

# What · Les questions auxquelles on doit savoir répondre

<div class="mt-4 space-y-3 text-lg">

<div v-click class="flex items-center gap-3"><span class="text-2xl">🛰️</span> « Est-ce que <strong>tous les collecteurs client</strong> tournent, et notre API répond-elle ? »</div>

<div v-click class="flex items-center gap-3"><span class="text-2xl">📦</span> « A-t-on reçu <strong>le volume de données attendu</strong> aujourd'hui ? »</div>

<div v-click class="flex items-center gap-3"><span class="text-2xl">⚙️</span> « Kestra est-il <strong>en bonne santé</strong> maintenant, et les jobs <strong>dérivent-ils</strong> ? »</div>

<div v-click class="flex items-center gap-3"><span class="text-2xl">🛡️</span> « Un <strong>scénario de sécurité redouté</strong> vient-il de se produire ? »</div>

<div v-click class="flex items-center gap-3"><span class="text-2xl">💸</span> « Où part le <strong>budget cloud & observabilité</strong> ce mois-ci ? »</div>

</div>

<div v-click class="mt-6 opacity-70 text-base">
Si une réponse demande d'ouvrir 4 outils → c'est exactement ce qu'on corrige.
</div>

<!--
À DIRE (avant clic) :
« Autre façon de voir le "quoi" : plutôt que des métriques, je liste les questions auxquelles on doit
pouvoir répondre en quelques secondes. »

[click] « Est-ce que tous les collecteurs client tournent, et notre API répond-elle ? »
[click] « A-t-on reçu le volume de données attendu aujourd'hui ? »
[click] « Kestra est-il en bonne santé maintenant, et est-ce que des jobs dérivent dans leur durée ? »
[click] « Est-ce qu'un scénario de sécurité redouté vient de se produire ? »
[click] « Et côté finances : où part le budget cloud et observabilité ce mois-ci ? »

[click] (ligne du bas) « La règle simple : si répondre à l'une de ces questions oblige à ouvrir quatre outils,
c'est précisément ce qu'on vient corriger. »

Lire chaque question à voix posée, en marquant un temps après chacune.
-->

---

# What · SLO / SLI par service critique

Quelques indicateurs cibles à formaliser avec les équipes (exemples) :

<div class="mt-3 text-sm">

| Service | Indicateur (SLI) | Objectif (SLO) indicatif |
|---|---|---|
| **API d'ingestion** | Disponibilité · latence p95 · taux 5xx | 99,9 % · < 300 ms · < 0,5 % |
| **Collecteurs client** | Heartbeat reçu dans la fenêtre attendue | 100 % des clients actifs / jour |
| **Volume d'ingestion** | Volume reçu vs attendu (par client) | Écart < 10 % sans alerte |
| **Kestra** | Taux d'échec des flows · flows en file | < 2 % · 0 flow zombie |
| **RDS** | Replication lag · saturation IOPS | < 5 s · < 80 % |

</div>

<div v-click class="mt-4 opacity-80 text-sm">
Le SLO sert à <strong>calibrer les alertes</strong> : on n'alerte que quand l'objectif est menacé → moins de bruit.
</div>

<!--
À DIRE (avant clic) :
« Pour ne pas alerter au hasard, on fixe des objectifs de service — des "SLO". En clair :
quel niveau on s'engage à tenir. Voici des exemples, à affiner avec les équipes.

Quelques repères : l'API d'ingestion disponible à 99,9 %, réponse sous 300 ms.
Les collecteurs : 100 % des clients actifs doivent donner signe de vie chaque jour.
Le volume d'ingestion : on suit le volume reçu par rapport à l'attendu, et on tolère un écart de moins
de 10 % avant d'alerter — on reste sur du volumétrique, pas sur la qualité de la donnée.
Kestra : moins de 2 % d'échecs et zéro flow bloqué. »

[click] (ligne du bas) « L'intérêt de ces objectifs, ce n'est pas le chiffre en soi :
c'est qu'ils servent à calibrer les alertes. On n'alerte que quand l'objectif est vraiment menacé.
C'est notre principal antidote au bruit. »

Préciser que les chiffres sont indicatifs et à valider — ne pas les défendre comme gravés dans le marbre.
-->

---

# What · Trois principes directeurs

<div grid="~ cols-3 gap-5" class="mt-8">

<div class="p-5 rounded-lg bg-blue-500/10 border border-blue-500/30">
<div class="text-3xl mb-2">1️⃣</div>
<div class="font-bold">Un seul outil d'alerte</div>
<div class="opacity-75 text-sm mt-2">Peu importe la source, l'alerte arrive au même endroit, lisible par tous.</div>
</div>

<div class="p-5 rounded-lg bg-blue-500/10 border border-blue-500/30">
<div class="text-3xl mb-2">2️⃣</div>
<div class="font-bold">Du général au job</div>
<div class="opacity-75 text-sm mt-2">De la santé plateforme jusqu'au flow individuel : on peut zoomer sans changer d'outil.</div>
</div>

<div class="p-5 rounded-lg bg-blue-500/10 border border-blue-500/30">
<div class="text-3xl mb-2">3️⃣</div>
<div class="font-bold">Chaque alerte = une action</div>
<div class="opacity-75 text-sm mt-2">Si une alerte n'appelle pas de décision, elle ne doit pas exister.</div>
</div>

</div>

<!--
À DIRE :
« Trois principes simples qui guideront toutes les décisions techniques derrière.

Un : un seul outil d'alerte. Peu importe d'où vient le signal, il arrive au même endroit,
et tout le monde sait le lire.

Deux : du général au particulier. On part de la santé globale et on peut zoomer jusqu'au job précis,
sans changer d'outil.

Trois — le plus important : chaque alerte égale une action. Si une alerte n'amène aucune décision,
elle ne doit pas exister. C'est la règle qui nous protège du bruit.

Avec ça en tête, voyons le COMMENT. »
-->

---
layout: section
---

# 3 · How ?
### Comment on le met en place

<!--
À DIRE :
« Le COMMENT. Je vous présente les options envisagées, ma recommandation, et un plan d'attaque concret. »
-->

---

# How · Trois scénarios de stack

<div class="text-xs">

| | **A · Tout-Elastic** | **B · Hybride** ⭐ | **C · Full open-source** |
|---|---|---|---|
| **Idée** | Tout dans Elastic (logs, métriques, APM, SIEM) | Chaque outil sur son terrain fort | Stack Grafana auto-hébergée (Loki/Mimir/Tempo) |
| **Métriques infra** | Elastic | Grafana + Prometheus / CloudWatch *(managé)* | Mimir self-hosted |
| **Logs** | Elastic (tout) | Logs volumineux → tier économique · sécu → Elastic | Loki self-hosted |
| **SIEM / sécu** | Elastic | **Elastic (conservé)** | À reconstruire |
| **Coût** | 🔴 Élevé, croît avec le volume | 🟢 Maîtrisé | 🟡 Licence faible, **exploitation lourde** |
| **Effort** | 🟢 Faible | 🟡 Moyen | 🔴 Élevé |
| **Risque** | Facture + verrou | Quelques outils à intégrer | Charge d'équipe importante |

</div>

<div v-click class="mt-3 text-center text-base">
⭐ Recommandation : <strong>Option B — Hybride</strong>
</div>

<!--
À DIRE (avant clic) :
« J'ai regardé trois scénarios honnêtement, sans présupposé.

Option A, "tout-Elastic" : on met tout dans Elastic. Avantage, c'est simple, un seul outil.
Inconvénient majeur, la facture — qui grimpe avec le volume — et un certain verrou fournisseur.

Option C, à l'opposé : tout en open-source auto-hébergé. La licence ne coûte presque rien,
mais c'est nous qui exploitons et maintenons tout — donc une charge d'équipe lourde, et il faudrait
reconstruire la partie sécurité qui marche déjà.

Option B, au milieu : l'hybride. On fait faire à chaque outil ce qu'il sait faire de mieux.
Coût maîtrisé, effort moyen, et surtout on conserve l'investissement sécurité. »

[click] (recommandation) « Ma recommandation, c'est l'option B, l'hybride. Je vous explique pourquoi
sur la slide suivante. »

Si quelqu'un fixe la colonne Coût : confirmer que A est le scénario qui aggrave la facture actuelle.
-->

---

# How · Pourquoi l'hybride

<div grid="~ cols-2 gap-8" class="mt-6">

<div>
<div class="text-lg font-bold mb-3 text-green-400">Ce qu'on garde</div>
<ul class="space-y-2 text-sm">
<li>✅ <strong>Elastic pour la sécurité / SIEM</strong> — là où il excelle, et où la rétention 1 an Entra ID est exigée (ISO 27001 / SOC 2)</li>
<li>✅ Tout l'investissement de détection déjà fait</li>
</ul>
</div>

<div>
<div class="text-lg font-bold mb-3 text-blue-400">Ce qu'on change</div>
<ul class="space-y-2 text-sm">
<li>🔄 Sortir <strong>métriques & logs volumineux</strong> d'Elastic vers des tiers moins chers (Prometheus/CloudWatch, stockage objet)</li>
<li>🔄 <strong>Grafana</strong> comme façade unique de dashboards & d'alertes</li>
<li>🔄 Ajouter la <strong>supervision API / collecteurs</strong> qui manque</li>
</ul>
</div>

</div>

<div v-click class="mt-8 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-center">
💡 On <strong>recentre Elastic sur sa valeur</strong> (sécurité) → on allège la facture <strong>sans rien perdre</strong> de la détection.
</div>

<!--
À DIRE (avant clic) :
« L'hybride, c'est un équilibre entre ce qu'on garde et ce qu'on change.

Ce qu'on garde, à gauche : Elastic pour la sécurité. C'est là qu'il excelle, et de toute façon
on est obligés de conserver les logs Entra ID un an pour la conformité — ISO 27001 et SOC 2.
Donc tout le travail de détection déjà fait, on le conserve intégralement.

Ce qu'on change, à droite : on sort d'Elastic les gros volumes — les métriques et les logs techniques —
vers des solutions moins chères. On met Grafana en façade unique pour les tableaux de bord et les alertes.
Et on ajoute enfin la supervision API et collecteurs qui nous manque. »

[click] (encadré vert) « La phrase à retenir : on recentre Elastic sur ce qui a le plus de valeur,
la sécurité. Résultat — et c'est ça le point pour le budget — on allège la facture sans rien perdre
de la détection. On ne sacrifie pas la sécurité pour économiser ; on arrête juste de payer le prix fort
pour stocker des logs techniques. »
-->

---

# How · Architecture cible (vue simplifiée)

```mermaid {scale: 0.62}
flowchart LR
  subgraph SRC["Sources"]
    A1["Infra AWS<br/>EKS · RDS · S3 · ALB"]
    A2["Workloads<br/>Kestra · Datalytics · Keycloak"]
    A3["API & collecteurs<br/>client"]
    A4["Sécurité<br/>GuardDuty · IAM · Entra ID · M365"]
  end

  subgraph COL["Collecte"]
    M["Métriques<br/>Prometheus / CloudWatch"]
    L["Logs ops<br/>tier économique"]
    S["Logs sécu<br/>Elastic (SIEM, 1 an)"]
    H["Sondes API<br/>heartbeat / synthetic"]
  end

  subgraph VIZ["Visualisation & alerte"]
    G["Grafana<br/>dashboards unifiés"]
    AL["Alerting unique"]
  end

  A1 --> M
  A2 --> M & L
  A3 --> H & M
  A4 --> S
  M --> G
  L --> G
  S --> G
  H --> AL
  G --> AL
  AL --> T["Teams<br/>par sévérité"]
```

<!--
À DIRE :
« Sans entrer dans la technique, lisez ce schéma de gauche à droite, en trois colonnes.

À gauche, les sources : notre infra, nos applications, l'API et les collecteurs, et la sécurité.

Au milieu, la collecte : chaque type de donnée va vers l'outil le plus adapté — et le moins cher
pour ce qu'il fait. Les métriques d'un côté, les logs techniques vers un stockage économique,
les logs de sécurité restent dans Elastic avec la rétention d'un an, et on ajoute des sondes
qui vérifient en permanence que l'API et les collecteurs répondent.

À droite, ce que les gens voient vraiment : Grafana, un seul endroit pour tous les tableaux de bord,
et un système d'alerte unique qui pousse vers Teams, trié par niveau de gravité.

Le message : peu importe d'où vient l'info, elle converge vers un point d'entrée unique. »

Tracer le chemin du doigt : Sources → Collecte → Grafana → Teams.
-->

---

# How · Stratégie de logs

<div grid="~ cols-2 gap-8" class="mt-4 text-sm">

<div>
<div class="font-bold text-lg mb-2">Trois tiers selon la valeur</div>

| Type | Outil | Rétention |
|---|---|---|
| **Sécurité / SIEM** | Elastic | **1 an** (conformité) |
| **Ops / applicatif** | Tier économique | 30–90 j |
| **Debug verbeux** | À la demande | court |

</div>

<div>
<div class="font-bold text-lg mb-2">Leviers de maîtrise</div>
<ul class="space-y-2">
<li>🧹 <strong>Nettoyer Elastic</strong> : remettre de l'ordre dans les index / ILM</li>
<li>🎚️ <strong>Standard Datalytics</strong> : INFO par défaut, DEBUG à la demande → moins de volume</li>
<li>🔐 <strong>Pas de données sensibles</strong> dans les logs (ISO 27001 / SOC 2)</li>
<li>📏 Rétention pilotée par <strong>l'usage réel</strong>, pas par défaut</li>
</ul>
</div>

</div>

<div v-click class="mt-5 text-center opacity-80">
Le bon log, au bon niveau, au bon endroit, le bon temps → moins de bruit <strong>et</strong> moins de coût.
</div>

<!--
À DIRE (avant clic) :
« Le poste de coût numéro un, ce sont les logs. Notre stratégie : trois niveaux selon la valeur.

Les logs de sécurité : gardés un an, dans Elastic, parce que la conformité l'exige. Non négociable.
Les logs d'exploitation courants : un stockage moins cher, gardés un à trois mois.
Et les logs de débogage très verbeux : activés seulement à la demande, gardés peu de temps.

Côté leviers concrets : on nettoie Elastic — remettre de l'ordre dans les index, c'est une source
d'économie immédiate. On applique le standard de logging déjà défini sur Datalytics : par défaut on log
l'essentiel, et on passe en mode détaillé seulement quand on enquête. On garantit qu'aucune donnée
sensible ne se retrouve dans les logs — encore la conformité. Et on pilote la durée de conservation
selon l'usage réel, pas par habitude. »

[click] (ligne du bas) « En une formule : le bon log, au bon niveau, au bon endroit, gardé le bon temps.
On gagne sur les deux tableaux à la fois — moins de bruit pour investiguer, et moins de coût. »
-->

---

# How · Alerting

<div grid="~ cols-2 gap-8" class="mt-4">

<div>
<div class="font-bold text-lg mb-3">Canaux Teams par sévérité</div>

<div class="space-y-2 text-sm">
<div class="p-3 rounded bg-red-500/15 border border-red-500/40">🔴 <strong>Critique</strong> — incident en cours, action immédiate <span class="opacity-60">(API down, break-glass, fuite données)</span></div>
<div class="p-3 rounded bg-amber-500/15 border border-amber-500/40">🟠 <strong>Warning</strong> — dérive à investiguer <span class="opacity-60">(durée job, complétude, RDS)</span></div>
<div class="p-3 rounded bg-blue-500/15 border border-blue-500/40">🔵 <strong>Info</strong> — pour traçabilité, pas d'action</div>
</div>
</div>

<div>
<div class="font-bold text-lg mb-3">Principes</div>
<ul class="space-y-2 text-sm">
<li>📨 <strong>Un canal d'alerte unique</strong> vers Teams, routé par sévérité</li>
<li>🤙 <strong>On-call léger</strong> : seul le 🔴 critique notifie en dehors des heures</li>
<li>📓 Chaque alerte critique pointe vers un <strong>runbook</strong></li>
<li>🔇 Anti-bruit : seuils calés sur les SLO, regroupement, silence planifié</li>
</ul>
</div>

</div>

<div v-click class="mt-4 text-xs opacity-70 text-center">
Note : aligner le canal — le brief dit <strong>Teams</strong>, certaines notes sécu mentionnent Slack. À trancher.
</div>

<!--
À DIRE (avant clic) :
« L'alerting, maintenant — c'est ce que les gens vivent au quotidien.

Trois niveaux de gravité, à gauche. Rouge : incident en cours, action immédiate — API à terre,
usage d'un compte break-glass, fuite de données. Orange : une dérive à investiguer, sans urgence —
un job qui s'allonge, une baisse de complétude, une base sous tension. Bleu : pour la traçabilité,
aucune action attendue.

À droite, nos principes. Un canal unique vers Teams, trié par gravité. Un on-call léger :
seul le rouge dérange quelqu'un en dehors des heures de bureau — le reste attend le lendemain.
Chaque alerte critique renvoie vers une fiche de procédure, un runbook, pour savoir quoi faire.
Et tout un dispositif anti-bruit : seuils alignés sur les objectifs, regroupement des alertes,
mise en silence pendant les maintenances. »

[click] (note du bas) « Un point à trancher avec vous : le brief parle de Teams, mais certaines notes
sécurité mentionnent Slack. Il faut qu'on choisisse un canal unique — je pars sur Teams par défaut,
dites-moi si c'est bien ça. »
-->

---

# How · Dashboards de référence

<div grid="~ cols-3 gap-5" class="mt-6">

<div class="p-5 rounded-lg border border-main">
<div class="text-3xl mb-2">👩‍💻</div>
<div class="font-bold">Équipe / Ops</div>
<div class="opacity-75 text-sm mt-2">Santé Kestra temps réel, flows en file & durées, état collecteurs, santé EKS/RDS.</div>
</div>

<div class="p-5 rounded-lg border border-main">
<div class="text-3xl mb-2">👔</div>
<div class="font-bold">Exécutif</div>
<div class="opacity-75 text-sm mt-2">Disponibilité des services, respect des SLO, incidents du mois — en un coup d'œil.</div>
</div>

<div class="p-5 rounded-lg border border-main">
<div class="text-3xl mb-2">💰</div>
<div class="font-bold">FinOps</div>
<div class="opacity-75 text-sm mt-2">Coûts AWS par poste, coût de l'observabilité, tendances & dérives.</div>
</div>

</div>

<div v-click class="mt-8 text-center opacity-80">
Question ouverte à arbitrer : <strong>Metabase</strong> en façade business vs <strong>Kibana/Grafana</strong> côté tech.
</div>

<!--
À DIRE (avant clic) :
« On prévoit trois tableaux de bord de référence, un par audience — parce qu'on ne regarde pas
les mêmes choses selon son rôle.

Pour les équipes techniques : la santé de Kestra en temps réel, les flows en file et leurs durées,
l'état des collecteurs, la santé de l'infra.

Pour la direction : la disponibilité des services, le respect des engagements, les incidents du mois —
en un coup d'œil, sans technique.

Pour le FinOps : où part le budget cloud, combien coûte l'observabilité elle-même, et les tendances. »

[click] (question du bas) « Une question ouverte que je voulais aussi remonter à Gauthier :
faut-il mettre Metabase comme façade pour la partie business, plutôt que les outils techniques ?
C'est un arbitrage à faire, pas un blocage. »
-->

---

# How · Les quick wins (sous 2–3 semaines)

<div class="mt-4 space-y-3">

<div v-click class="p-3 rounded-lg bg-green-500/10 border border-green-500/30">
<strong>🛰️ Sonde API & collecteurs</strong> — <strong>heartbeat côté serveur</strong> (le collecteur signale « je suis vivant » sur son canal existant) + alerte critique si silence. <span class="opacity-70 text-sm">Aucun accès à l'infra client requis.</span>
</div>

<div v-click class="p-3 rounded-lg bg-green-500/10 border border-green-500/30">
<strong>⚙️ Dashboard santé Kestra</strong> — flows zombies/en file + durée des jobs en temps réel.
</div>

<div v-click class="p-3 rounded-lg bg-green-500/10 border border-green-500/30">
<strong>🛡️ 3 alertes Elastic</strong> — <em>Add security info</em> (FIDO2/passkey) · <em>Anonymous IP</em> · <em>Break-glass</em>. <span class="opacity-70 text-sm">Investigation → détection proactive.</span>
</div>

<div v-click class="p-3 rounded-lg bg-green-500/10 border border-green-500/30">
<strong>🧹 Nettoyage Elastic</strong> — index & ILM → lisibilité + premières économies.
</div>

</div>

<div v-click class="mt-4 text-center opacity-80 text-sm">
Des résultats visibles vite, qui démontrent la valeur avant l'investissement complet.
</div>

<!--
À DIRE (avant clic) :
« Concrètement, on peut livrer des choses utiles en deux à trois semaines, sans attendre la cible complète.
Quatre quick wins. »

[click] (sonde API) « Un : une sonde sur l'API et les collecteurs. Le principe est important —
c'est un battement de cœur côté serveur : le collecteur, qui est notre logiciel, signale "je suis vivant"
sur le canal qu'il utilise déjà pour nous envoyer ses données. Donc aucun accès à l'infra du client n'est
nécessaire — on détecte le silence de notre côté, et on lève une alerte critique dès que ça se tait.
C'est l'angle mort le plus risqué, donc on commence par là. »

[click] (Kestra) « Deux : un tableau de bord de santé Kestra en temps réel — flows bloqués,
en file d'attente, et durée des jobs. »

[click] (alertes Elastic) « Trois : trois alertes de sécurité déjà identifiées — ajout d'un moyen
d'authentification, connexion depuis une IP anonyme, et usage d'un compte break-glass.
On passe de l'investigation a posteriori à la détection en temps réel. »

[click] (nettoyage) « Quatre : le nettoyage d'Elastic — gain de lisibilité immédiat, et nos premières économies. »

[click] (ligne du bas) « L'intérêt : des résultats visibles vite, qui prouvent la valeur
avant d'engager l'investissement complet. »
-->

---

# How · Feuille de route

<div class="text-sm opacity-60 mb-4">Phasage indicatif — chaque phase est livrable indépendamment</div>

<div grid="~ cols-3 gap-5">

<div class="p-4 rounded-lg border border-main">
<div class="text-xs uppercase tracking-wide opacity-60">Phase 1</div>
<div class="font-bold text-lg mb-2">Quick wins</div>
<ul class="space-y-1 text-sm opacity-80">
<li>Sonde API & collecteurs</li>
<li>Santé Kestra</li>
<li>3 alertes Elastic + nettoyage</li>
</ul>
</div>

<div class="p-4 rounded-lg border border-main">
<div class="text-xs uppercase tracking-wide opacity-60">Phase 2</div>
<div class="font-bold text-lg mb-2">Socle unifié</div>
<ul class="space-y-1 text-sm opacity-80">
<li>Grafana en façade</li>
<li>Métriques infra (Prometheus/CloudWatch)</li>
<li>SLO services critiques</li>
</ul>
</div>

<div class="p-4 rounded-lg border border-main">
<div class="text-xs uppercase tracking-wide opacity-60">Phase 3</div>
<div class="font-bold text-lg mb-2">Consolidation & FinOps</div>
<ul class="space-y-1 text-sm opacity-80">
<li>Dashboards exec & FinOps</li>
<li>Runbooks + on-call léger</li>
<li>Optimisation coûts & rétention</li>
</ul>
</div>

</div>

<div v-click class="mt-6 text-center opacity-80">
Chaque phase apporte de la valeur seule — pas de « big bang ».
</div>

<!--
À DIRE (avant clic) :
« La mise en œuvre se fait en trois phases.

Phase 1, les quick wins qu'on vient de voir : sonde API, santé Kestra, alertes sécurité, nettoyage.

Phase 2, le socle unifié : Grafana en façade, les métriques d'infra centralisées,
et la formalisation des objectifs de service.

Phase 3, la consolidation et le volet financier : les tableaux de bord direction et FinOps,
les procédures avec un on-call léger, et l'optimisation des coûts et de la rétention. »

[click] (ligne du bas) « Le point rassurant : chaque phase apporte de la valeur toute seule.
Pas de "big bang", pas de tunnel de six mois avant le premier résultat. On peut s'arrêter ou réorienter
entre chaque phase. »
-->

---
layout: center
class: text-center
---

# Décisions à trancher aujourd'hui

<div class="grid grid-cols-2 gap-4 mt-6 text-left text-sm">
  <div class="p-3 rounded border border-main">✅ Valider l'orientation <strong>Option B — Hybride</strong></div>
  <div class="p-3 rounded border border-main">🎯 Confirmer le canal d'alerte : <strong>Teams</strong></div>
  <div class="p-3 rounded border border-main">📊 Façade business : <strong>Metabase</strong> ou non</div>
  <div class="p-3 rounded border border-main">🤙 Niveau d'<strong>on-call</strong> souhaité (léger ?)</div>
  <div class="p-3 rounded border border-main">📏 Rétention logs ops cible (30 / 90 j)</div>
  <div class="p-3 rounded border border-main">🚀 Go sur les <strong>quick wins</strong></div>
</div>

<div v-click class="mt-10 text-xl">
👉 Si on valide l'orientation, on démarre par la <strong>sonde API</strong> et la <strong>santé Kestra</strong>.
</div>

<!--
À DIRE (avant clic) :
« Pour que cette réunion serve à quelque chose, voici ce que j'aimerais qu'on tranche aujourd'hui.

Un : valider l'orientation hybride, l'option B.
Deux : confirmer Teams comme canal d'alerte unique.
Trois : décider si on veut Metabase en façade business.
Quatre : le niveau d'astreinte qu'on souhaite — je propose un on-call léger.
Cinq : la durée de conservation des logs techniques — un ou trois mois.
Et six : le feu vert pour lancer les quick wins. »

[click] (ligne du bas) « Et si vous validez l'orientation aujourd'hui, on démarre dès cette semaine
par les deux chantiers les plus rentables : la sonde API et la santé Kestra. »

Marquer un silence après la liste pour laisser venir les questions / décisions.
-->

---
layout: center
class: text-center
---

# Merci

<div class="opacity-70 mt-4">
Vision unifiée · alertes actionnables · proactivité · coût maîtrisé
</div>

<div class="mt-8 opacity-50 text-sm">
Why → What → How
</div>

<!--
À DIRE :
« Merci. Pour résumer en quatre mots : une vision unifiée, des alertes actionnables,
de la proactivité, et un coût maîtrisé. Je prends vos questions. »

Garder en tête pour le Q&A :
- Chiffres de coût Elastic exact : à compléter avec la facture réelle (donnée non disponible à ce stade).
- Migration Retool : intégrée au pilier Workloads dès qu'elle est faite.
- Sécurité : on ne perd rien de l'existant, on complète seulement.
-->
