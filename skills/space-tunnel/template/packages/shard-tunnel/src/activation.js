import { assertAttributes, assertEmptyElement, createMarkupSurfaceFacet, textAttribute } from "@hypit/hypit/markup";
import { canonicalize, sameType } from "@hypit/hypit/protocol";
import { sealGraphFragment } from "@hypit/hypit/author";
import { createAdmissionPackageFacet } from "@hypit/hypit/admission";
import { createProducerPackageFacet } from "@hypit/hypit/producer";
import { compositionTypes } from "@hypit/composition";
import { mediaTypes } from "@hypit/media";
import { timelineTypes } from "@hypit/timeline";
import { spatialTypes } from "@hypit/spatial";
import { temporalTypes } from "@hypit/temporal";
import { resolveTemporalWindowReference, temporalWindowAttributeNames, temporalWindowAttributeVocabulary,
  resolveTemporalContext, temporalContextAttributeVocabulary } from "@hypit/temporal/markup";
import { renderTunnel } from "./render.js";

const module = { name: "@cinematic/shard-tunnel", version: "1" };
const optionsType = { module, name: "TunnelOptions" };
const producer = { module, name: "compose" };
const inputs = [
  { name: "timeline", type: timelineTypes.timeline }, { name: "within", type: spatialTypes.frame },
  { name: "window", type: temporalTypes.window },
  { name: "media", type: mediaTypes.synchronized }, { name: "sourceWindow", type: temporalTypes.window },
  { name: "person", type: mediaTypes.synchronized }, { name: "personWindow", type: temporalTypes.window },
  { name: "options", type: optionsType },
];
export const manifest = { format: "hypit.module@1", ...module,
  dependencies: [compositionTypes.visualTrack, mediaTypes.synchronized, timelineTypes.timeline,
    spatialTypes.frame, temporalTypes.window].map(type => ({ module: type.module }))
    .filter((d, i, a) => a.findIndex(x => x.module.name === d.module.name) === i),
  types: [{ name: optionsType.name }], capabilities: [],
  producers: [{ name: producer.name, inputs, outputs: [{ name: "visual", type: compositionTypes.visualTrack }], needs: [] }],
};
const fragment = sealGraphFragment({ inputs, operations: [{ id: "compose", producer,
  inputs: Object.fromEntries(inputs.map(input => [input.name, { kind: "fragment-input", name: input.name }])),
  result: { kind: "output", name: "visual" } }],
  exports: [{ name: "visual", type: compositionTypes.visualTrack, root: { kind: "fragment-operation", operation: "compose" } }],
});
const inline = (record) => {
  if (record?.value.kind !== "inline") throw new Error("Tunnel inputs must be inline values.");
  return record.value.value;
};
const component = { producers: [{ producer, handler: ({ inputs }) => ({ needs: {}, outputs: {
  visual: { kind: "inline", value: canonicalize(renderTunnel(inline(inputs.timeline), inline(inputs.within),
    inline(inputs.window), inline(inputs.media), inline(inputs.sourceWindow), inline(inputs.person), inline(inputs.personWindow), inline(inputs.options))) },
} }) }] };

const ATTRS = ["id", "seed", "stack-order", "reveal-at", "flashes", "build-end", "person-from", "layout"];
export const decodeSurface = ({ element, resolveReference }) => {
  assertAttributes(element, ["id", "timeline", "within", "media", "source-window", "person", "person-window", ...ATTRS.slice(1),
    ...temporalWindowAttributeNames]);
  assertEmptyElement(element);
  const id = textAttribute(element, "id");
  const reference = (name, type) => {
    const raw = element.attributes[name];
    if (typeof raw !== "object" || raw.kind !== "reference") throw new Error(`${name} must be a reference.`);
    const value = resolveReference(raw.path);
    if (value === undefined || !sameType(type, value.type)) throw new Error(`${name} has the wrong type.`);
    return value;
  };
  const context = resolveTemporalContext({ element, resolveReference });
  const window = resolveTemporalWindowReference({ element, resolveReference });
  const options = { id, seed: Number(textAttribute(element, "seed")),
    stackingOrder: Number(textAttribute(element, "stack-order")),
    revealAt: Number(textAttribute(element, "reveal-at")),
    flashes: textAttribute(element, "flashes").split(",").map(Number),
    buildEnd: Number(textAttribute(element, "build-end")), personFrom: Number(textAttribute(element, "person-from")),
    layout: textAttribute(element, "layout") };
  return { records: [{ id: `${id}.options`, type: optionsType, value: { kind: "inline", value: canonicalize(options) }, range: element.range }],
    fragments: [fragment],
    components: [{ id, fragment: fragment.id,
      inputs: { timeline: context.timeline.ref, within: reference("within", spatialTypes.frame).ref,
        media: reference("media", mediaTypes.synchronized).ref,
        sourceWindow: reference("source-window", temporalTypes.window).ref,
        person: reference("person", mediaTypes.synchronized).ref,
        personWindow: reference("person-window", temporalTypes.window).ref,
        window: window.ref, options: { kind: "record", id: `${id}.options` } },
      outputs: { visual: `${id}.visual` }, range: element.range }],
    exports: [`${id}.visual`] };
};
const declaration = { name: "tunnel", tag: "Tunnel", mode: "structured",
  outputs: [compositionTypes.visualTrack, optionsType],
  vocabulary: { summary: "Footage shatters into a perspective tunnel of video shards, flashes full frame, then a pixel ring opens back to the full picture.",
    attributes: [
      ...ATTRS.map(name => ({ name, kind: "literal", required: true, summary: name })),
      ...temporalContextAttributeVocabulary,
      ...[{ name: "within", type: spatialTypes.frame }, { name: "media", type: mediaTypes.synchronized },
        { name: "source-window", type: temporalTypes.window }, { name: "person", type: mediaTypes.synchronized },
        { name: "person-window", type: temporalTypes.window }]
        .map(({ name, type }) => ({ name, kind: "reference", required: true, accepts: [type], summary: name })),
      ...temporalWindowAttributeVocabulary,
    ], ports: [{ name: "visual", type: compositionTypes.visualTrack, summary: "The tunnel scene." }],
    example: '<tunnel:Tunnel id="tunnel" timeline={t.timeline} within={canvas.bounds} media={clip.media} source-window={t.clip} during={t.clip} seed="7" stack-order="0" reveal-at="0.83" flashes="0.11,0.25"/>',
  },
};
export const hypitPackage = { format: "hypit.package@1", modules: [{ manifest }],
  facets: [createProducerPackageFacet(component), createAdmissionPackageFacet(component),
    createMarkupSurfaceFacet({ module, declaration, handler: decodeSurface })] };
export default hypitPackage;
