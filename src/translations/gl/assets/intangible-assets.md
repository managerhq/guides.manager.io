---
title: "Activos intanxibles e amortización"
description: "Software, licenzas, patentes e fondo de comercio. A mesma idea que os activos fixos, para cousas que non se poden tocar."
navTitle: "Activos intanxibles"
sourceHash: "d767ff305c8a"
---
Un activo intanxible é algo valioso que non ten forma física e que dura máis dun ano: software comprado, unha licenza, unha patente, unha marca rexistrada, un canon de franquía, o fondo de comercio xurdido da compra dunha empresa.

Igual que cun activo fixo, o seu custo repártese ao longo da súa vida útil. Nos activos intanxibles ese reparto chámase **amortización** en vez de depreciación. Todo o demais funciona da mesma maneira.

| Activos fixos | Activos intanxibles |
|---|---|
| Pestana `Fixed Assets` | Pestana `Intangible Assets` |
| Pestana `Depreciation Entries` | Pestana `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Os pasos

1. Activa `Intangible Assets` e `Amortization Entries` con `Customize`.
2. Crea o activo: `New Intangible Asset`, cun `Item name` e unha `Amortization rate`.
3. Rexistra a compra cun pagamento ou cunha factura de compra. Na liña escolle `Intangible assets, at cost` e despois o activo.
4. Ao final de cada período, rexistra a amortización con `New Amortization Entry`, ou deixa que `Reports` → `Amortization Calculation Worksheet` a calcule e fai clic en `New Amortization Entry` no informe.
5. Cando o activo se venda ou xa non teña ningún valor, edítao, marca `Disposed intangible asset` e introduce a data. Se o vendiches, rexistra primeiro o recibo en `Intangible assets, at cost` → o activo, exactamente igual que cun activo fixo.

Para o detalle de cada paso, le [Activos fixos e depreciación](/assets/fixed-assets/) e cambia os nomes segundo a táboa de arriba.

Se xa tiñas o activo antes de comezar con Manager, introduce o seu custo e a súa amortización ata a data en `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Un activo que non procede dunha compra
Non todos os activos intanxibles se compran nunha soa transacción. Parte do prezo dunha empresa que compras pode ser fondo de comercio ou unha carteira de clientes. Os custos de desenvolvemento que primeiro contabilizaches como gastos pode que máis adiante teñan que figurar como un activo, por exemplo unha patente. Neses casos o importe trasládase cun [asento de diario](/accountants/journal-entries/): cargo en `Intangible assets, at cost` → o activo, aboamento na conta na que está agora o custo. As túas normas contables deciden cando se permite isto.
:::

## Que conta como activo intanxible

| Normalmente un activo intanxible | Normalmente un gasto |
|---|---|
| Software comprado en propiedade cunha licenza de varios anos | Subscricións mensuais de software |
| Unha patente ou unha marca rexistrada que pagaches por adquirir | Taxas de renovación |
| Un canon de franquía ou de licenza que cobre varios anos | Cotas anuais de licenza |
| O fondo de comercio pagado ao comprar unha empresa | Publicidade, formación |

As normas contables e fiscais sobre os intanxibles varían. Pregúntalle ao teu contable cales dos teus custos cumpren os requisitos.
