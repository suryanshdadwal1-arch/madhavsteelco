# 03 People Middle Section Spec

## 1. Screenshot Identity

* File name: `03-people-middle-section.png`
* Page: People
* Section: Environment cards
* Target route: `/people`
* Crop purpose: Capture full environment card text and sizing.

## 2. Visible Layout Structure

* Header/nav/footer visible: none.
* Section order: continuation of Environment cards.
* Column/grid layout: five tall white cards in a row.
* Image placement: icons at top of each card.
* Approximate section height: cards about 390px high.
* Spacing/padding: equal card gutters; generous internal padding.
* Alignment notes: icons and text centered.
* Joins/transitions: next section begins after this crop.

## 3. Text Inventory

* Card title: `Energy and Process Efficiency`.
* Text: `Our galvanizing line operates with auto-controlled temperature-fired furnaces, optimising energy consumption while ensuring consistent coating quality. Process efficiency improvements are an ongoing priority across all production areas.`
* Card title: `Solar Energy`.
* Text: `Madhav Udyog has invested in on-site solar power generation at our manufacturing facility in Mandi Gobindgarh. With an installed capacity of [PLACEHOLDER — insert kW or MW], our solar installation reduces our dependence on grid power and lowers the carbon footprint of our manufacturing operations.`
* Card title: `Green Steel`.
* Text: `Madhav Udyog is currently in the process of obtaining Green Steel certification, a formal recognition of our commitment to environmentally responsible steel manufacturing. This certification, once awarded, will further strengthen our position as a manufacturer that meets the environmental procurement standards of our clients and contributes to a more sustainable steel industry.`
* Card title: `Responsible Sourcing`.
* Text: `Raw materials are sourced from SAIL, the Steel Authority of India Limited, ensuring traceable, quality-assured inputs from a responsible domestic supplier, reducing our dependence on imports and supporting the Indian steel ecosystem.`
* Card title: `Water Conservation`.
* Text: `Water is a shared resource and a shared responsibility. Madhav Udyog has taken concrete steps towards water conservation in the communities around our operations. We have supported the development of a pond in a local village, a direct intervention that supports groundwater recharge, agricultural activity, and community water access. This work is carried out through direct company initiative, in partnership with the Art of Living Foundation, and through our association with Sanatan Dharam Kumar Sabha.`

## 4. Asset Inventory

* Icons: green line icons; need final icon set or placeholders.
* Photos/backgrounds: none in cards.
* Asset status: icons likely placeholder.

## 5. Color Notes

* Green titles/icons, black body, white cards, subtle grey borders.

## 6. Typography Notes

* Card title: 17px bold.
* Body: 14px, centered, line height around 1.35.

## 7. Component Plan

* Environment card component with title/body/icon props.
* Preserve placeholder `[PLACEHOLDER — insert kW or MW]` exactly if no approved value exists.

## 8. Acceptance Checklist

* Full visible card text captured.
* Placeholder text remains clearly marked.
* No invented solar capacity.
* Mobile-safe card stacking.
