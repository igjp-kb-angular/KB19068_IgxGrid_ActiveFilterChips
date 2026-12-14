import { ChangeDetectionStrategy, Component, computed, input, signal, viewChild } from '@angular/core';
import { IgxChipComponent } from '@infragistics/igniteui-angular/chips';
import { type IFilteringExpressionsTree } from '@infragistics/igniteui-angular/core';
import { IgxButtonDirective, IgxRippleDirective } from '@infragistics/igniteui-angular/directives';
import { IGX_GRID_DIRECTIVES, IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { IgxIconComponent } from '@infragistics/igniteui-angular/icon';
import { Product } from './product.model';

/** 列フィルターが設定されている列 */
interface ActiveFilter {
  field: string;
  header: string;
}

/**
 * 商品データを表示するグリッド。
 * Excel スタイルフィルターで絞り込める。
 * - フィルター適用中の列をグリッド上部にチップで一覧表示する（個別解除・一括解除可）
 */
@Component({
  selector: 'app-product-results-grid',
  imports: [IGX_GRID_DIRECTIVES, IgxButtonDirective, IgxRippleDirective, IgxIconComponent, IgxChipComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (isFiltered()) {
      <div class="filter-notice" role="region" aria-label="適用中の列フィルター">
        <igx-icon aria-hidden="true">filter_alt</igx-icon>
        <strong>列フィルター適用中：</strong>
        @for (filter of activeFilters(); track filter.field) {
          <igx-chip
            [removable]="true"
            [attr.aria-label]="filter.header + ' のフィルター'"
            (remove)="grid.clearFilter(filter.field)"
          >
            {{ filter.header }}
          </igx-chip>
        }
        <button igxButton="outlined" igxRipple type="button" (click)="grid.clearFilter()">
          <igx-icon aria-hidden="true">filter_alt_off</igx-icon>
          すべて解除
        </button>
      </div>
    }

    <igx-grid
      #grid
      [data]="data()"
      primaryKey="id"
      [allowFiltering]="true"
      filterMode="excelStyleFilter"
      (filteringExpressionsTreeChange)="syncActiveFilters($event)"
      height="520px"
    >
      <igx-column field="id" header="ID" dataType="number" width="90px" [pinned]="true" />
      <igx-column field="name" header="商品名" dataType="string" width="200px" [pinned]="true" />
      <igx-column field="category" header="カテゴリ" dataType="string" width="140px" />
      <igx-column field="maker" header="メーカー" dataType="string" width="160px" />
      <igx-column field="origin" header="産地" dataType="string" width="140px" />
      <igx-column field="janCode" header="JAN コード" dataType="string" width="170px" />
      <igx-column field="price" header="価格（円）" dataType="number" width="140px" />
      <igx-column field="cost" header="原価（円）" dataType="number" width="140px" />
      <igx-column field="stock" header="在庫数" dataType="number" width="120px" />
      <igx-column field="weight" header="重量（g）" dataType="number" width="130px" />
      <igx-column field="rating" header="評価" dataType="number" width="110px" />
      <igx-column field="warehouse" header="保管倉庫" dataType="string" width="160px" />
      <igx-column
        field="releaseDate"
        header="発売日"
        dataType="date"
        width="150px"
        [pipeArgs]="{ format: 'yyyy/MM/dd' }"
      />
      <igx-column
        field="lastUpdated"
        header="最終更新日"
        dataType="date"
        width="150px"
        [pipeArgs]="{ format: 'yyyy/MM/dd' }"
      />
      <igx-column field="discontinued" header="販売終了" dataType="boolean" width="130px" />
    </igx-grid>
  `,
  styles: `
    :host {
      display: grid;
      gap: 0.5rem;
    }
    .filter-notice {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem;
      background: var(--ig-warn-50);
    }
  `,
})
export class ProductResultsGrid {
  readonly data = input.required<Product[]>();

  private readonly grid = viewChild.required<IgxGridComponent>('grid');

  protected readonly activeFilters = signal<ActiveFilter[]>([]);
  protected readonly isFiltered = computed(() => this.activeFilters().length > 0);

  /**
   * フィルター条件の変更をチップ表示に反映する。
   * grid.clearFilter() による解除でも filteringExpressionsTreeChange は発火するため、ここだけで同期できる
   */
  protected syncActiveFilters(tree: IFilteringExpressionsTree): void {
    const grid = this.grid();
    const fields = tree.filteringOperands
      .map((operand) => operand.fieldName)
      .filter((field): field is string => !!field);
    this.activeFilters.set(
      [...new Set(fields)].map((field) => ({
        field,
        header: grid.getColumnByName(field)?.header || field,
      })),
    );
  }
}
