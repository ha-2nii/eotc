# Canonical & Functional Hierarchy of the Ethiopian Orthodox Tewahedo Church (EOTC)
*Canonical Structure, Sacramental Hierarchy & Role-Based System Design Reference*

This reference documents the canonical and functional structure of the Ethiopian Orthodox Tewahedo Church. Governance operates across three distinct dimensions:
1. **Sacramental Holy Orders**
2. **Monastic Vocation**
3. **Administrative / Functional Titles**

---

## 1. Canonical Sacramental Hierarchy (The Threefold Ministry)

| Order / Branch | Amharic Title | English Title | Canonical Role & Sacramental Scope |
| :--- | :--- | :--- | :--- |
| **Episcopate**<br>(ጳጳሳት) | ርዕሰ ሊቃነ ጳጳሳት | Patriarch & Catholicos | Supreme spiritual head of the Church, Archbishop of Axum, Ichege of the See of St. Tekle Haymanot, and Chairman of the Holy Synod. Holds full sacramental and administrative leadership. |
| | ሊቀ ጳጳስ | Archbishop / Metropolitan | Senior hierarch presiding over a major diocese, province, or international see. Member of the Holy Synod. Consecrates priests, deacons, and altars (Tabots). |
| | ጳጳስ | Bishop | Diocesan shepherd with full episcopal authority. Member of the Holy Synod. Oversees all clergy and parishes within their assigned diocese. |
| **Presbyterate**<br>(ክህነት / ቄስ) | ሊቀ ካህናት / ሄጉሜን | Archpriest / Hegumen | Senior priest serving as regional vicar, monastic superior, or head of a major cathedral under the local bishop. |
| | ቄስ / ካህን | Priest (Presbyter) | Ordained minister empowered to celebrate Divine Liturgy (Qeddase) and administer sacraments (Baptism, Matrimony, Confession, Anointing). Attached to a parish church. |
| **Diaconate**<br>(ዲያቆናት) | ሊቀ ዲያቆን | Archdeacon | Chief deacon overseeing the diaconate team during major liturgical services and administrative tasks within a diocese or church. |
| | ዲያቆን | Full Deacon | Ordained assistant to the priest during Divine Liturgy. Assists with reading scripture, handling sacred vessels, and administering Holy Communion. |
| | ንፍቀ ዲያቆን | Sub-Deacon (Epideacon) | Minor order. Assists deacons and priests, prepares the church for liturgy, and reads specific biblical lessons. |

---

## 2. Governing Body: The Holy Synod (ቅዱስ ሲኖዶስ)

- **Composition:** Composed of all active Bishops, Archbishops, and the Patriarch.
- **Leadership:** Presided over by His Holiness the Patriarch as Chairman.
- **Authority:** Decides on canon law, doctrine, election and consecration of bishops, inter-church relations, and major administrative policy.

---

## 3. Monastic Track & Administrative Titles

| Role / Title | Amharic Title | Canonical & Administrative Function |
| :--- | :--- | :--- |
| **Monk / Nun** | መነኩሴ / መነኩሴት | Consecrated monastic vocation. In Church canon law, all Bishops are drawn exclusively from celibate monks. |
| **Alaqa** | አለቃ | Chief administrator/governor of a parish or monastery, exercising administrative authority over local parish clergy. |
| **Nebura-Id / Liqe Siltanat** | ንቡረ እድ / ሊቀ ሥልጣናት | High administrative prelates/deans over historic sees (e.g., Axum Zion) or major cathedrals. |
| **Memhir** | መምህር | Master teacher or monastic Abbot responsible for traditional theological education and spiritual instruction. |
| **Debtera** | ደብተራ | Highly educated lay scholar, cantor, scribe, and composer specializing in sacred liturgical music and poetry. |

---

## 4. Recommended System Architecture (Multi-Dimensional Model)

> **System Recommendation:** Store sacramental status and administrative roles as separate schema attributes rather than flattening them into a single linear integer.

| Attribute Name | Data Type | Description / Allowed Values |
| :--- | :--- | :--- |
| `sacramental_order` | Enum | `PATRIARCH`, `ARCHBISHOP`, `BISHOP`, `ARCHPRIEST`, `PRIEST`, `ARCHDEACON`, `DEACON`, `SUB_DEACON`, `LAITY` |
| `is_monastic` | Boolean | `true` if consecrated monk/nun (Prerequisite for episcopal candidacy) |
| `is_synod_member` | Boolean | `true` for active members of the Holy Synod (`PATRIARCH`, `ARCHBISHOP`, `BISHOP`) |
| `functional_roles` | Array / JSON | `["ALAQA"]`, `["NEBURA_ID"]`, `["MEMHIR"]`, `["DEBTERA"]` |
