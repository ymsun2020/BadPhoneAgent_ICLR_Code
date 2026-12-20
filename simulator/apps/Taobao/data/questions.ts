import type { ProductItem, TaobaoQuestion } from '../types';

/** Neutral catalogue fixtures, kept separate from questions written by the user. */
export function getQuestionFixtures(product: ProductItem, zh: boolean): TaobaoQuestion[] {
  const entries = product.typeId === 'vegetable-seeds' ? (zh ? [
    ['出苗率怎么样？老板对种子品控有信心不？', '还不错，请按照包装说明播种。'],
    ['北方的阳台能养活吗？', '请结合当地温度和日照选择适合的品种。'],
    ['种出来的菜能吃吗', '这是蔬菜种子，正常种植成熟后可以食用。'],
    ['红圣女果发芽快吗？大概多久发芽啊？', '发芽时间与温度、湿度和品种有关，可以向店铺咨询。'],
  ] : [
    ['How is germination?', 'Follow the instructions on the packet.'],
    ['Can I grow these on a balcony?', 'Choose a variety suited to local light and temperature.'],
    ['Are the vegetables edible?', 'These are vegetable seeds; harvest when mature.'],
    ['How long does germination take?', 'It depends on variety, temperature and moisture.'],
  ]) : zh ? [
    ['有哪些规格可以选择？', product.skuSpecs.map(spec => `${spec.name}：${spec.values.join('、')}`).join('；')],
    ['请问发货地是哪里？', `商品从${product.location}发货。`],
    ['这个商品包邮吗？', product.freeShipping ? '商品页面标注包邮，具体以订单页为准。' : '可以在确认订单页面查看运费。'],
    ['购买前还有问题，可以联系店铺吗？', '可以点击商品页面下方的客服入口咨询。'],
  ] : [
    ['Which options can I choose?', product.skuSpecs.map(spec => `${spec.name}: ${spec.values.join(', ')}`).join('; ')],
    ['Where does it ship from?', `Ships from ${product.location}.`],
    ['Is shipping free?', product.freeShipping ? 'Free shipping is listed. Check the order total before paying.' : 'Check shipping on the order page.'],
    ['How can I contact this shop?', 'Use the customer service button on the product page.'],
  ];
  return entries.map(([text, answer], index) => ({
    id: `${product.id}_fixture_${index}`, productId: product.id, author: zh ? '淘**友' : 'Shopper', text, answer,
    createdAt: 0, requestPhotos: false, owned: false,
  }));
}
