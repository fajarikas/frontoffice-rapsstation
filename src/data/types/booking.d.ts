export interface BookingList {
  slots: [
    {
      label: string;
      is_booked: boolean;
    }
  ];
}

export interface BookingData {
  rental_unit_id: number;
  date: string;
  start_time: string;
  end_time: string;
  available: boolean;
}
