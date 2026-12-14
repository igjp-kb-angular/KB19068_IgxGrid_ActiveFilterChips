import { Injectable } from '@angular/core';
import { Product } from './product.model';

const NAME_PARTS = ['プレミアム', 'オーガニック', '北海道産', '特選', '国産', 'お徳用', '贅沢', '定番'];
const ITEMS = ['緑茶', 'コーヒー', '醤油', 'クッキー', 'チーズ', '玄米', 'ハム', 'トマト', '鮭', 'ジュース', '味噌', 'チョコレート'];
/** ITEMS と同じ並びのカテゴリ */
const CATEGORIES = ['飲料', '飲料', '調味料', '菓子', '乳製品', '穀物', '加工肉', '野菜', '魚介', '飲料', '調味料', '菓子'];
const MAKERS = ['山田食品', '青葉フーズ', '東海物産', '北斗乳業', '桜商事', '海浜水産'];
const ORIGINS = ['北海道', '青森県', '静岡県', '新潟県', '鹿児島県', '長野県', '愛知県'];
const WAREHOUSES = ['東京第1倉庫', '東京第2倉庫', '大阪倉庫', '福岡倉庫', '札幌倉庫'];

/** 商品データを提供するサービス（サンプルデータを使用） */
@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly products: readonly Product[] = createSampleProducts(300);

  /** 全商品を返す */
  getAll(): Product[] {
    return [...this.products];
  }
}

/** サンプルデータを生成する */
function createSampleProducts(count: number): Product[] {
  return Array.from({ length: count }, (_, i) => {
    const itemIndex = (i * 7) % ITEMS.length;
    const price = 100 + ((i * 137) % 50) * 50;
    return {
      id: i + 1,
      name: `${NAME_PARTS[i % NAME_PARTS.length]}${ITEMS[itemIndex]}`,
      category: CATEGORIES[itemIndex],
      maker: MAKERS[(i * 5) % MAKERS.length],
      origin: ORIGINS[(i * 3) % ORIGINS.length],
      janCode: `49${String(10000000000 + i * 7919).slice(-11)}`,
      price,
      cost: Math.round(price * (0.5 + ((i * 13) % 30) / 100)),
      stock: (i * 53) % 200,
      weight: 100 + ((i * 31) % 20) * 50,
      rating: 1 + ((i * 17) % 41) / 10,
      warehouse: WAREHOUSES[(i * 11) % WAREHOUSES.length],
      releaseDate: new Date(2020 + (i % 6), (i * 5) % 12, ((i * 11) % 28) + 1),
      lastUpdated: new Date(2026, (i * 3) % 12, ((i * 7) % 28) + 1),
      discontinued: i % 9 === 0,
    };
  });
}
