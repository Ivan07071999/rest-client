export interface IItem {
  id: number;
  selected: boolean;
  firstInput: {
    value: string;
    placeholder?: 'header';
  };
  secondInput: {
    value: string;
    placeholder?: 'value';
  };
};
