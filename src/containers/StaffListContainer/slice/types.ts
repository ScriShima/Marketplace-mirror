export type IStaff = {
  id: string;
  nickname: string;
  name: string;
  surname: string;
  full_name: string;
  user_type: string;
  image_file: string;
  state: string;
  user_type_title: string;
  sr_value: string;
};

export type IStaffList = Array<IStaff>;

export type IStaffListContainerStateLoading = { staffList: boolean };
export interface StaffListContainerState {
  loading: IStaffListContainerStateLoading;
  error: { staffList: any };
  staffList: IStaffList;
}
