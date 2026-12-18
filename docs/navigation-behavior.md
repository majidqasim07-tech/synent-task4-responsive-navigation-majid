# Navigation behavior

## Desktop
The primary links remain visible in a single horizontal row. The Explore control opens a compact dropdown. Clicking outside the dropdown or pressing Escape closes it.

## Mobile
The menu button controls the navigation panel and exposes its state through aria-expanded. Selecting an in-page link closes the menu. Escape closes open navigation and returns focus to the menu button.

## Responsive transition
At wider viewports the navigation is inline. At narrow viewports it becomes a vertically stacked panel below the header. The cart label is reduced to its count to preserve room for the menu control.