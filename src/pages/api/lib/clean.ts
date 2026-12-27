import { optimize, type PluginConfig } from "svgo";

const defaultSvgoConfig: Array<PluginConfig> = [
  "convertStyleToAttrs",
  "removeDoctype",
  "removeXMLProcInst",
  "removeComments",
  "removeMetadata",
  "removeEditorsNSData",
  "cleanupAttrs",
  "mergeStyles",
  "inlineStyles",
  "minifyStyles",
  "removeUselessDefs",
  "cleanupNumericValues",
  "convertColors",
  "removeUnknownsAndDefaults",
  "removeNonInheritableGroupAttrs",
  "removeUselessStrokeAndFill",
  "cleanupEnableBackground",
  "removeHiddenElems",
  "removeEmptyText",
  "convertShapeToPath",
  "convertEllipseToCircle",
  "moveElemsAttrsToGroup",
  "moveGroupAttrsToElems",
  "collapseGroups",
  "convertPathData",
  "convertStyleToAttrs",
  "convertTransform",
  "removeEmptyAttrs",
  "removeEmptyContainers",
  "removeUnusedNS",
  "mergePaths",
  "sortAttrs",
  "sortDefsChildren",
  "removeTitle",
  "removeDesc",
];

const replaceStroke: PluginConfig = {
  name: "replaceStroke",
  fn: () => ({
    element: {
      enter({ attributes }) {
        if (/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(attributes.stroke)) {
          attributes.stroke = "currentColor";
        }
      },
    },
  }),
};

export const clean = (svg: string, cleanupIds: boolean, currentColor = false) => {
  const plugins = [...defaultSvgoConfig];
  if (currentColor) {
    plugins.splice(plugins.indexOf("convertColors"), 0, replaceStroke);
  }
  if (cleanupIds) {
    plugins.push({ name: "cleanupIds", params: { minify: cleanupIds } });
  }

  const { data } = optimize(svg, {
    plugins,
  });

  return data;
};
