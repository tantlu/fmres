import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db, checkIsSandbox, appId } from '../firebase';
import { type ResourceItem, type CustomItemInstallGuide } from '../types';
import { DEFAULT_RESOURCES } from '../defaultData';
import DetailPage from '../components/modals/DetailPage';
import DonateModal from '../components/modals/DonateModal';

interface ViewItemProps {
  isAdmin?: boolean;
  onDuplicate?: (item: ResourceItem) => void;
  onEdit?: (item: ResourceItem) => void;
}

export default function ViewItem({ isAdmin, onDuplicate, onEdit }: ViewItemProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState<ResourceItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  // --- HÀM XỬ LÝ QUAY LẠI THÔNG MINH ---
  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1); // Quay lại trang trước (giữ vị trí scroll)
    } else {
      navigate('/', { replace: true }); // Về trang chủ (nếu là link trực tiếp)
    }
  };

  const handleSaveCustomGuide = async (targetItem: ResourceItem, customGuide: CustomItemInstallGuide) => {
    const updatedItem: ResourceItem = { ...targetItem, customInstallGuide: customGuide };
    setItem(updatedItem);
    if (isAdmin && db && targetItem.id) {
      try {
        const docRef = checkIsSandbox()
          ? doc(db, 'artifacts', appId, 'public', 'data', 'fm_resources_v1', targetItem.id)
          : doc(db, 'fm_resources_v1', targetItem.id);
        await updateDoc(docRef, { customInstallGuide: customGuide });
      } catch (e) {
        console.warn('Lưu customInstallGuide lên Firestore thất bại (đã cập nhật local):', e);
      }
    }
  };

  useEffect(() => {
    const fetchItem = async () => {
      if (!id) return;
      if (!db) {
        const defaultItem = DEFAULT_RESOURCES.find(d => d.id === id);
        if (defaultItem) {
          setItem(defaultItem);
        } else {
          navigate('/', { replace: true });
        }
        setLoading(false);
        return;
      }
      try {
        const docRef = checkIsSandbox() 
          ? doc(db, 'artifacts', appId, 'public', 'data', 'fm_resources_v1', id) 
          : doc(db, 'fm_resources_v1', id);
          
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setItem({ id: docSnap.id, ...docSnap.data() } as ResourceItem);
        } else {
          // Fallback tìm trong default resources
          const defaultItem = DEFAULT_RESOURCES.find(d => d.id === id);
          if (defaultItem) {
            setItem(defaultItem);
          } else {
            navigate('/', { replace: true });
          }
        }
      } catch (error) {
        console.error("Lỗi lấy dữ liệu:", error);
        // Khi lỗi mạng hoặc quyền truy cập, thử tìm trong default items
        const defaultItem = DEFAULT_RESOURCES.find(d => d.id === id);
        if (defaultItem) {
          setItem(defaultItem);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id, navigate]);

  if (loading) return (
    <div className="min-h-screen bg-[#090d16] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-slate-700 border-t-emerald-400 rounded-full animate-spin"></div>
        <p className="text-slate-400 text-xs font-medium">Đang tải bài viết...</p>
      </div>
    </div>
  );

  return (
    <>
      <DetailPage 
        item={item} 
        isAdmin={isAdmin}
        onClose={handleBack}
        onDonate={() => setIsDonateOpen(true)}
        onDuplicate={onDuplicate}
        onEdit={onEdit}
        onSaveCustomGuide={handleSaveCustomGuide}
      />
      <DonateModal 
        isOpen={isDonateOpen} 
        onClose={() => setIsDonateOpen(false)} 
        item={item} 
        isAdmin={isAdmin}
        onEdit={onEdit}
      />
    </>
  );
}