import { Component, inject } from '@angular/core';
import { SORTS } from '../../../../core/models/sort-option';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { prettyCategory } from '../../../../core/utils/format';
import { ProductsStore } from '../../products.store';

/** Barra de categorías, favoritos y orden. */
@Component({
  selector: 'app-navproductos',
  templateUrl: './navproductos.html',
  styleUrl: './navproductos.css',
})
export class Navproductos {
  readonly store = inject(ProductsStore);
  readonly favs = inject(FavoritesService);
  readonly sorts = SORTS;
  readonly pretty = prettyCategory;
}
