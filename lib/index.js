import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "养水流程";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "cycle_water",
    description: "养水流程：按参数返回水族养护方案。",
    parameters: {"step":{"type":"string","description":"步骤（养水/开缸放鱼/换水/清洗过滤/检疫新鱼），默认养水"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const step = a.step || "养水";
  const rows = {
    "养水": { how: "注水后开过滤+打氧，运转7-14天建立硝化系统", check: "水质清澈、氨氮=0", tip: "养水期勿放鱼，可放闯缸鱼加速" },
    "开缸放鱼": { how: "先放少量闯缸鱼（斑马鱼/皮实鱼）", check: "观察3-5天无异常", tip: "分批放鱼，每次1-3条，间隔1周" },
    "换水": { how: "每周换水1/4-1/3，用困过的水（除氯）", check: "水温与缸内一致", tip: "换水勿全换，会破坏硝化系统" },
    "清洗过滤": { how: "每月清洗滤棉（用缸内水冲，勿用自来水）", check: "滤棉不堵即可", tip: "勿清洗滤材（硝化细菌栖息地）" },
    "检疫新鱼": { how: "新鱼先隔离检疫1-2周（盐浴/药浴）", check: "无白点/烂鳍再入主缸", tip: "检疫能防交叉感染" },
  };
  const r = rows[step] || rows["养水"];
  return { output: { step, how: r.how, check: r.check, tip: r.tip, note: "养鱼先养水：硝化系统（氨→亚硝酸盐→硝酸盐）是水质稳定核心，别急着放鱼。" } };
})(args),
  }));
}

export { apply, inject, name };
