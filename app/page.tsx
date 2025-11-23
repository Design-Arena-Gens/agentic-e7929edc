'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [selectedFlavor, setSelectedFlavor] = useState('فراولة');
  const [showModal, setShowModal] = useState(false);

  const categories = [
    'موهيتو',
    'عصائر',
    'مكسيمام باور',
    'برجر',
    'زنجر',
    'بروست',
    'شاورما',
    'الحلويات'
  ];

  const flavors = [
    'فراولة',
    'توت أزرق',
    'بلاك بيري',
    'رمان',
    'بطيخ',
    'تفاح أخضر',
    'هاواي'
  ];

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <h1>حلو ومالح</h1>
        </div>
      </header>

      {/* Search Bar */}
      <div className={styles.searchSection}>
        <input
          type="text"
          placeholder="ابحث عن وجبتك المفضلة..."
          className={styles.searchInput}
        />
      </div>

      {/* Categories */}
      <div className={styles.categories}>
        {categories.map((category, index) => (
          <button key={index} className={styles.categoryBtn}>
            {category}
          </button>
        ))}
      </div>

      {/* Featured Product */}
      <div className={styles.featuredProduct}>
        <div className={styles.productBadge}>الأكثر طلباً</div>
        <div className={styles.tempBadge}>بارد</div>

        <div className={styles.productImage}>
          <div className={styles.mojitoGlass}>
            <div className={styles.drink}></div>
            <div className={styles.ice}></div>
            <div className={styles.mint}>🌿</div>
            <div className={styles.straw}></div>
          </div>
        </div>

        <div className={styles.productInfo}>
          <h2 className={styles.productTitle}>موهيتو منعش</h2>
          <p className={styles.productDescription}>
            انتعاش الصيف في كوب! مزيج الصودا الفوارة مع النعناع والليمون ونكهتك المفضلة.
          </p>

          <div className={styles.priceSection}>
            <span className={styles.price}>600</span>
            <span className={styles.currency}>ر.ي</span>
          </div>

          <div className={styles.flavorSection}>
            <label className={styles.flavorLabel}>اختر النكهة:</label>
            <div className={styles.flavorGrid}>
              {flavors.map((flavor, index) => (
                <button
                  key={index}
                  className={`${styles.flavorBtn} ${selectedFlavor === flavor ? styles.selectedFlavor : ''}`}
                  onClick={() => setSelectedFlavor(flavor)}
                >
                  {flavor}
                </button>
              ))}
            </div>
          </div>

          <button
            className={styles.addToCartBtn}
            onClick={() => setShowModal(true)}
          >
            إضافة للطلب
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <h3 className={styles.footerTitle}>حلو ومالح</h3>
          <p className={styles.footerTagline}>من كل طعم لقمة</p>

          <div className={styles.footerInfo}>
            <p className={styles.address}>
              📍 صنعاء - شملان - يمين دوار دار الحجر - سوق السودة
            </p>
            <p className={styles.phone}>
              📞 782015207
            </p>
            <p className={styles.hours}>
              🕐 10:00 ص - 01:00 ص
            </p>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {showModal && (
        <div className={styles.modal} onClick={() => setShowModal(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h3>تم الإضافة للطلب!</h3>
            <p>موهيتو {selectedFlavor}</p>
            <button onClick={() => setShowModal(false)} className={styles.modalBtn}>
              حسناً
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
