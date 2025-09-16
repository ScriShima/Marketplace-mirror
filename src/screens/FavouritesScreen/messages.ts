export const scope = 'app.screens.FavouritesScreen';

const messages = {
  yourPersonalFavourites: {
    scope: `${scope}.yourPersonalFavourites`,
    options: {
      defaultValue: 'Your personal list of favourite salons',
    },
  },
  findSalons: {
    scope: `${scope}.findSalons`,
    options: {
      defaultValue: 'Find a salon',
    },
  },
  favouriteDescription: {
    scope: `${scope}.favouriteDescription`,
    options: {
      defaultValue: 'Found a place you really like?',
    },
  },
  addAsalon: {
    scope: `${scope}.addAsalonByHearting`,
    options: {
      defaultValue: 'Add it by tapping the ',
    },
  },
  ByHearting: {
    scope: `${scope}.ByHearting`,
    options: {
      defaultValue: ' in the location',
    },
  },
  MyFavourites: {
    scope: `${scope}.MyFavourites`,
    options: {
      defaultValue: 'My favourites',
    },
  },
};
export default messages;
