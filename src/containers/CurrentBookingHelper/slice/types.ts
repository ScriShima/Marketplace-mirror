export type IStaffAvailability = Array<{
  staff: {
    staff_id: string;
    staff_nickname: string;
  };
  hours: Array<string>;
}>;

export type ITimeRange = Array<{
  time: string;
  selected: boolean;
  noShow: boolean;
}>;

export type CurrentBookingHelperStateLoading = {
  bookingAvailability: boolean;
  bookingAvailabilityBooked: boolean;
};
export interface CurrentBookingHelperState {
  timeRange: ITimeRange;
  loading: CurrentBookingHelperStateLoading;
  error: { bookingAvailability: any; bookingAvailabilityBooked: any };
  bookingAvailabilities: IStaffAvailability;
  bookingAvailabilitiesBooked: IStaffAvailability;
  bookingAvailabilityBookedAny: boolean;
}
