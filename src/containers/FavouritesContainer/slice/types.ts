export interface FavouritesContainerState {
  loading: { setId: boolean; save: boolean; remove: boolean };
  error: { setId: any; save: any; remove: any };
  favourites: any;
}
