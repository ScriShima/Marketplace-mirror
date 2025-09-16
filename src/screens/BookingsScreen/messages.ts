export const scope = 'app.screen.StaffSelectScreen';

const messages = {
  noBookingHistory: {
    scope: `${scope}.noBookingHistory`,
    options: {
      defaultValue: 'No Bookings History',
    },
  },
  noAppointments: {
    scope: `${scope}.noAppointments`,
    options: {
      defaultValue: 'No Upcoming Appointments',
    },
  },
  bookAgain: {
    scope: `${scope}.bookAgain`,
    options: {
      defaultValue: 'Book again',
    },
  },
  findSalonNearYou: {
    scope: `${scope}.findSalonNearYou`,
    options: {
      defaultValue: 'Find treatments near you',
    },
  },
  youHaveNoBookings: {
    scope: `${scope}.youHaveNoBookings`,
    options: {
      defaultValue:
        'You have no bookings yet...\nTry some connected clinics and find the best service!',
    },
  },
  zoomMeeting: {
    scope: `${scope}.zoomMeeting`,
    options: {
      defaultValue: 'Zoom Meeting',
    },
  },
  canceled: {
    scope: `${scope}.canceled`,
    options: {
      defaultValue: 'Canceled',
    },
  },
  discount: {
    scope: `${scope}.discount`,
    options: {
      defaultValue: 'Discount - ',
    },
  },
  useCheckout: {
    scope: `${scope}.useCheckout`,
    options: {
      defaultValue: 'Here will be your completed appointments',
    },
  },
  totalServices: {
    scope: `${scope}.totalServices`,
    options: {
      defaultValue: 'Total services',
    },
  },
  service: {
    scope: `${scope}.service`,
    options: {
      defaultValue: 'Service',
    },
  },
};

export default messages;
