# Utility previews

## Pixels Mini · free browser tool

[Resize an image](https://baoal31.github.io/utility-previews/) or download the [offline preview](https://github.com/BaoAL31/utility-previews/releases/latest/download/pixels-mini.zip), extract it and open `index.html`. No installation required. Images are processed locally, not uploaded. The hosted page uses GitHub Pages, which receives normal browser requests.

Convert a single JPG, PNG or WebP to JPEG or WebP. The full Chrome extension adds batch processing and a ZIP download. [Request batch access](https://github.com/BaoAL31/utility-previews/issues/new?title=Pixels%20batch%20preview).

## TraceCost Mini · free calculator

[Compare cost per successful task](https://baoal31.github.io/utility-previews/tracecost/). Enter two sets of model prices and success counts. All calculations happen in your browser. The sample prices are fictional.

### TraceCost CLI preview

What would the same AI workload cost at different model rates? TraceCost reads a JSONL task log and a local rate card. Failed attempts count toward spend. Example output using fictional rates:

```text
Observed cost: $17.150000
Rank  Model    Estimated cost  Savings vs observed
1     model-b  $12.300000      $4.850000
2     model-a  $24.600000      -$7.450000
3     model-c  $37.200000      -$20.050000
```

This holds token usage constant, not model quality. [Request the CLI](https://github.com/BaoAL31/utility-previews/issues/new?title=TraceCost%20preview).

## Stacks · Roblox developer kit preview

Server-side Luau inventory and crafting. Crafting can reuse the slots freed by ingredients. If even the last output won't fit, the inventory rolls back. Example server-owned recipe:

```luau
local recipe = { inputs = { wood = 2 }, outputs = { plank = 4 } }
local ok, reason = Crafting.craft(inventory, recipe)
```

Tested in standalone Luau, not yet in Roblox Studio. [Request the kit](https://github.com/BaoAL31/utility-previews/issues/new?title=Stacks%20preview).

Only the two Mini tools are distributed here. Requests are public GitHub issues: do not include personal details, private logs or images.
