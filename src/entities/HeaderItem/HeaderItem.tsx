import Image from 'next/image';
import MyInput from '@/shared/ui/MyInput/MyInput';
import imgDelete from '../../../public/delete_20dp_E3E3E3_FILL0_wght400_GRAD0_opsz20.png';
import imgSelect from '../../../public/check_20dp_E3E3E3_FILL0_wght400_GRAD0_opsz20.png';
import styles from './HeaderItem.module.css';

const HeaderItem = () => {
  return (
    <div className={styles['header-item']}>
      <button className={styles['select-button']}>
        <Image src={imgSelect} alt='select' width={20} height={20}/>
      </button>
      <MyInput />
      <MyInput />
      <button className={styles['delete-button']}>
        <Image src={imgDelete} alt="delete" width={25} height={25} />
      </button>
    </div>
  );
};

export default HeaderItem;
