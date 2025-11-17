import React, { useState, useEffect, useCallback } from 'react';
import { Search, Plus, FileText, Edit, Trash2, Download, Filter } from 'lucide-react';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc 
} from 'firebase/firestore';
// Importa a conexão do arquivo na raiz
import { db } from './firebase-config.js'; 

const INVENTORY_COLLECTION = 'inventory'; 

// ===========================================
// COMPONENTE MODAL DE ITEM (Criação/Edição)
// ===========================================

const ItemModal = ({ item, onSave, onClose }) => {
    const [formData, setFormData] = useState(item || { nome: '', setor: '', patrimonio: '', equipamento: '', usuario: '' });
    
    // Atualiza o formulário se o item mudar (para edição)
    useEffect(() => { 
        setFormData(item ? { 
            ...item, 
            patrimonio: String(item.patrimonio || '') // Garante que é uma string para o campo de input
        } : { 
            nome: '', 
            setor: '', 
            patrimonio: '', 
            equipamento: '', 
            usuario: '' 
        }); 
    }, [item]);
    
    const handleSubmit = (e) => { e.preventDefault(); onSave(formData); };
    
    return (
        <div style={{position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50}}>
            <div style={{backgroundColor: 'white', borderRadius: '8px', padding: '32px', maxWidth: '448px', width: '100%', margin: '0 16px'}}>
                <h2 style={{fontSize: '24px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '24px'}}>
                    {item ? 'Editar Item' : 'Novo Item'}
                </h2>
                <form onSubmit={handleSubmit}>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                        <input type="text" placeholder="Nome" value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} style={{padding: '12px', border: '1px solid #ccc', borderRadius: '4px'}} required />
                        <input type="text" placeholder="Setor" value={formData.setor} onChange={(e) => setFormData({ ...formData, setor: e.target.value })} style={{padding: '12px', border: '1px solid #ccc', borderRadius: '4px'}} required />
                        <input type="number" placeholder="Número do Patrimônio" value={formData.patrimonio} onChange={(e) => setFormData({ ...formData, patrimonio: e.target.value })} style={{padding: '12px', border: '1px solid #ccc', borderRadius: '4px'}} required />
                        <input type="text" placeholder="Tipo de Equipamento" value={formData.equipamento} onChange={(e) => setFormData({ ...formData, equipamento: e.target.value })} style={{padding: '12px', border: '1px solid #ccc', borderRadius: '4px'}} required />
                        <input type="text" placeholder="Nome de Usuário" value={formData.usuario} onChange={(e) => setFormData({ ...formData, usuario: e.target.value })} style={{padding: '12px', border: '1px solid #ccc', borderRadius: '4px'}} />
                    </div>
                    <div style={{display: 'flex', gap: '12px', marginTop: '24px'}}>
                        <button type="submit" style={{flex: 1, backgroundColor: '#2563eb', color: 'white', padding: '12px', borderRadius: '6px', border: 'none'}}>Salvar</button>
                        <button type="button" onClick={onClose} style={{flex: 1, backgroundColor: '#ccc', color: '#333', padding: '12px', borderRadius: '6px', border: 'none'}}>Cancelar</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// ===========================================
// COMPONENTE MODAL DE TERMO
// ===========================================

const TermModal = ({ item, onDownload, onClose }) => {
    return (
        <div style={{position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '16px'}}>
            <div style={{backgroundColor: 'white', borderRadius: '8px', padding: '32px', maxWidth: '768px', width: '100%', maxHeight: '90vh', overflowY: 'auto'}}>
                <h2 style={{fontSize: '24px', fontWeight: 'bold', color: '#1e3a8a', marginBottom: '24px'}}>Termo de Responsabilidade</h2>
                <div style={{backgroundColor: '#f9fafb', padding: '24px', borderRadius: '8px', border: '2px solid #ccc', marginBottom: '24px', lineHeight: '1.6'}}>
                    <div style={{textAlign: 'center', marginBottom: '24px'}}>
                        <h3 style={{fontSize: '18px', fontWeight: 'bold'}}>TERMO DE RESPONSABILIDADE DE EQUIPAMENTO</h3>
                        <p style={{fontSize: '16px', fontWeight: 'semibold', color: '#1e3a8a', marginTop: '8px'}}>FRIOLOG BRASIL</p>
                    </div>
                    
                    <p>
                        Eu, <strong>{item.nome}</strong>, portador(a) da matrícula/usuário <strong>{item.usuario}</strong>, 
                        lotado(a) no setor <strong>{item.setor}</strong>, declaro ter recebido em perfeitas condições 
                        de uso e funcionamento o equipamento abaixo discriminado:
                    </p>

                    <div style={{backgroundColor: 'white', padding: '16px', borderRadius: '4px', border: '1px solid #ccc', margin: '16px 0'}}>
                        <p><strong>TIPO DE EQUIPAMENTO:</strong> {item.equipamento}</p>
                        <p><strong>NÚMERO DE PATRIMÔNIO:</strong> {item.patrimonio}</p>
                        <p><strong>DATA DE RECEBIMENTO:</strong> {new Date().toLocaleDateString('pt-BR')}</p>
                    </div>
                    
                    <div>
                        <p style={{fontWeight: 'semibold', marginBottom: '8px'}}>Comprometo-me a:</p>
                        <ol style={{listStyle: 'decimal inside', marginLeft: '0', fontSize: '14px'}}>
                            <li>Zelar pela conservação e bom uso do equipamento;</li>
                            <li>Comunicar imediatamente qualquer defeito ou problema técnico;</li>
                            <li>Não realizar empréstimos a terceiros;</li>
                            <li>Devolver o equipamento quando solicitado ou ao desligar-me da empresa;</li>
                            <li>Responsabilizar-me por eventuais danos causados por mau uso.</li>
                        </ol>
                    </div>

                    <p style={{fontSize: '14px', textAlign: 'justify', marginTop: '16px'}}>
                        Estou ciente de que o equipamento é de propriedade da FRIOLOG BRASIL e deve ser 
                        utilizado exclusivamente para fins profissionais.
                    </p>

                    <div style={{marginTop: '32px', paddingTop: '24px', borderTop: '2px solid #ccc'}}>
                        <p style={{textAlign: 'center'}}>_________________________________</p>
                        <p style={{textAlign: 'center', fontWeight: 'semibold'}}>Assinatura do Responsável</p>
                        <p style={{textAlign: 'center'}}>{item.nome}</p>
                        <p style={{textAlign: 'center', marginTop: '16px'}}>Data: {new Date().toLocaleDateString('pt-BR')}</p>
                    </div>
                </div>

                <div style={{display: 'flex', gap: '12px'}}>
                    <button onClick={onDownload} style={{flex: 1, backgroundColor: '#059669', color: 'white', padding: '12px', borderRadius: '6px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        <Download size={20} style={{marginRight: '8px'}} /> Baixar Termo
                    </button>
                    <button onClick={onClose} style={{flex: 1, backgroundColor: '#ccc', color: '#333', padding: '12px', borderRadius: '6px', border: 'none'}}>
                        Fechar
                    </button>
                </div>
            </div>
        </div>
    );
};


// ===========================================
// COMPONENTE PRINCIPAL: INVENTORY SYSTEM
// ===========================================

const InventorySystem = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSector, setFilterSector] = useState('TODOS');
  const [filterEquipment, setFilterEquipment] = useState('TODOS');
  const [showModal, setShowModal] = useState(false);
  const [showTermModal, setShowTermModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null); 
  const [selectedItem, setSelectedItem] = useState(null);

  // 1. LEITURA EM TEMPO REAL (READ)
  useEffect(() => {
    const inventoryCollectionRef = collection(db, INVENTORY_COLLECTION);
    
    const unsubscribe = onSnapshot(inventoryCollectionRef, (snapshot) => {
      const inventoryList = snapshot.docs.map(documento => ({
        ...documento.data(),
        id: documento.id, 
      }));
      setItems(inventoryList);
    }, (error) => {
      console.error("Erro ao carregar dados do Firestore: ", error);
    });

    return () => unsubscribe();
  }, []); 

  // Filtros e Busca (Otimizado com useCallback)
  const filterItems = useCallback(() => {
    let filtered = items;

    if (searchTerm) {
      filtered = filtered.filter(item =>
        (item.nome || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.usuario || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.patrimonio || '').toString().includes(searchTerm)
      );
    }

    if (filterSector !== 'TODOS') {
      filtered = filtered.filter(item => item.setor === filterSector);
    }

    if (filterEquipment !== 'TODOS') {
      filtered = filtered.filter(item => item.equipamento === filterEquipment);
    }

    setFilteredItems(filtered);
  }, [searchTerm, filterSector, filterEquipment, items]);

  useEffect(() => {
    filterItems();
  }, [filterItems]);

  // Listas de filtros geradas dinamicamente
  const sectors = ['TODOS', ...new Set(items.map(item => item.setor).filter(Boolean))];
  const equipmentTypes = ['TODOS', ...new Set(items.map(item => item.equipamento).filter(Boolean))];


  // 2. CRIAÇÃO/ATUALIZAÇÃO DE DADOS (CREATE/UPDATE - Otimizado com useCallback)
  const handleAddEdit = useCallback(async (formData) => {
    const dataToSave = { 
      ...formData, 
      patrimonio: formData.patrimonio ? Number(formData.patrimonio) : null 
    };
    
    try {
      if (editingItem && editingItem.id) {
        // ATUALIZAR (UPDATE)
        const itemDocRef = doc(db, INVENTORY_COLLECTION, editingItem.id);
        await updateDoc(itemDocRef, dataToSave);
      } else {
        // ADICIONAR (CREATE)
        await addDoc(collection(db, INVENTORY_COLLECTION), dataToSave);
      }
    } catch (e) {
      console.error("Erro ao salvar/atualizar o documento: ", e);
      alert("Houve um erro ao salvar os dados. Verifique sua conexão e regras do Firebase.");
    }
    
    setShowModal(false);
    setEditingItem(null);
  }, [editingItem]); 


  // 3. EXCLUSÃO DE DADOS (DELETE - Otimizado com useCallback)
  const handleDelete = useCallback(async (itemId, itemName) => {
    if (confirm(`Tem certeza que deseja excluir o item de ${itemName || 'este patrimônio'}? Esta ação é irreversível.`)) {
      try {
        const itemDocRef = doc(db, INVENTORY_COLLECTION, itemId);
        await deleteDoc(itemDocRef);
      } catch (e) {
        console.error("Erro ao excluir o documento: ", e);
        alert("Houve um erro ao excluir o item.");
      }
    }
  }, []); 

  const generateTerm = (item) => {
    setSelectedItem(item);
    setShowTermModal(true);
  };

  const downloadTerm = () => {
    if (!selectedItem) return;

    const termContent = `
TERMO DE RESPONSABILIDADE DE EQUIPAMENTO
FRIOLOG BRASIL

Eu, ${selectedItem.nome || '___________________'}, portador(a) da matrícula/usuário ${selectedItem.usuario || '___________________'}, 
lotado(a) no setor ${selectedItem.setor || '___________________'}, declaro ter recebido em perfeitas condições 
de uso e funcionamento o equipamento abaixo discriminado:

TIPO DE EQUIPAMENTO: ${selectedItem.equipamento || '___________________'}
NÚMERO DE PATRIMÔNIO: ${selectedItem.patrimonio || '___________________'}
DATA DE RECEBIMENTO: ${new Date().toLocaleDateString('pt-BR')}

Comprometo-me a:
1. Zelar pela conservação e bom uso do equipamento;
2. Comunicar imediatamente qualquer defeito ou problema técnico;
3. Não realizar empréstimos a terceiros;
4. Devolver o equipamento quando solicitado ou ao desligar-me da empresa;
5. Responsabilizar-me por eventuais danos causados por mau uso.

Estou ciente de que o equipamento é de propriedade da FRIOLOG BRASIL e deve ser 
utilizado exclusivamente para fins profissionais.

_________________________________
Assinatura do Responsável
${selectedItem.nome || '___________________'}

Data: ${new Date().toLocaleDateString('pt-BR')}`;

    const blob = new Blob([termContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Termo_${selectedItem.nome || 'Item'}_${selectedItem.patrimonio || 'SemPatrimonio'}.txt`;
    a.click();
  };
  
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6', padding: '32px' }}>
      <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ backgroundColor: '#1e3a8a', padding: '8px', borderRadius: '8px' }}>
              <FileText style={{ color: 'white' }} size={24} />
            </div>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>Sistema de Inventário</h1>
              <p style={{ color: '#6b7280', margin: 0 }}>Friolog Brasil</p>
            </div>
          </div>
          <button
            onClick={() => { setEditingItem(null); setShowModal(true); }}
            style={{ backgroundColor: '#2563eb', color: 'white', padding: '10px 16px', borderRadius: '6px', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'semibold' }}
          >
            <Plus size={20} />
            Novo Item
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
          <div style={{ position: 'relative' }}>
            <Search style={{ position: 'absolute', left: '12px', top: '12px', color: '#9ca3af' }} size={20} />
            <input
              type="text"
              placeholder="Buscar por nome, usuário ou patrimônio..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', paddingLeft: '40px', paddingRight: '16px', padding: '12px', border: '1px solid #ccc', borderRadius: '8px' }}
            />
          </div>

          <div style={{ position: 'relative' }}>
            <Filter style={{ position: 'absolute', left: '12px', top: '12px', color: '#9ca3af' }} size={20} />
            <select
              value={filterSector}
              onChange={(e) => setFilterSector(e.target.value)}
              style={{ width: '100%', paddingLeft: '40px', paddingRight: '16px', padding: '12px', border: '1px solid #ccc', borderRadius: '8px', appearance: 'none' }}
            >
              {sectors.map(sector => (
                <option key={sector} value={sector}>{sector}</option>
              ))}
            </select>
          </div>

          <div style={{ position: 'relative' }}>
            <Filter style={{ position: 'absolute', left: '12px', top: '12px', color: '#9ca3af' }} size={20} />
            <select
              value={filterEquipment}
              onChange={(e) => setFilterEquipment(e.target.value)}
              style={{ width: '100%', paddingLeft: '40px', paddingRight: '16px', padding: '12px', border: '1px solid #ccc', borderRadius: '8px', appearance: 'none' }}
            >
              {equipmentTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ backgroundColor: '#eff6ff', borderRadius: '8px', padding: '16px', marginBottom: '16px' }}>
          <p style={{ color: '#1e3a8a', fontWeight: 'semibold', margin: 0 }}>
            Total de Equipamentos: {items.length}
          </p>
        </div>
      </div>

      <div style={{ marginTop: '24px', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
          <thead>
            <tr style={{ backgroundColor: '#1e3a8a', color: 'white' }}>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600' }}>Nome</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600' }}>Setor</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600' }}>Patrimônio</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600' }}>Equipamento</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: '600' }}>Usuário</th>
              <th style={{ padding: '16px', textAlign: 'center', fontWeight: '600' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item, index) => (
              <tr key={item.id} style={{ borderBottom: index < filteredItems.length - 1 ? '1px solid #e5e7eb' : 'none' }}>
                {/* 1. Nome (Garante string vazia se nulo/undefined) */}
                <td style={{ padding: '16px', fontWeight: '500' }}>{item.nome || ''}</td> 
                {/* 2. Setor (Garante string vazia se nulo/undefined) */}
                <td style={{ padding: '16px' }}>{item.setor || ''}</td> 
                {/* 3. Patrimônio (Badge ajustado para layout) */}
                <td style={{ padding: '16px' }}>
                  {(item.patrimonio && item.patrimonio !== 0) ? (
                    <span style={{ 
                      backgroundColor: '#bfdbfe', 
                      color: '#1e3a8a', 
                      padding: '4px 12px', 
                      borderRadius: '9999px', 
                      fontWeight: '600', 
                      fontSize: '14px' 
                  }}>
                      {item.patrimonio}
                    </span>
                  ) : (
                      // Renderiza elemento invisível para manter a altura da linha
                      <span style={{ 
                          backgroundColor: '#bfdbfe', 
                          color: '#1e3a8a', 
                          padding: '4px 12px', 
                          borderRadius: '9999px', 
                          fontWeight: '600', 
                          fontSize: '14px',
                          opacity: 0
                      }}>0</span>
                  )}
                </td>
                {/* 4. Equipamento (Garante string vazia se nulo/undefined) */}
                <td style={{ padding: '16px' }}>{item.equipamento || ''}</td> 
                {/* 5. Usuário (Garante string vazia se nulo/undefined) */}
                <td style={{ padding: '16px' }}>{item.usuario || ''}</td> 
                {/* 6. Ações */}
                <td style={{ padding: '16px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                    {/* Botão Gerar Termo (Verde) */}
                    <button
                      onClick={() => generateTerm(item)}
                      style={{ backgroundColor: '#22c55e', color: 'white', padding: '8px', borderRadius: '6px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                      title="Gerar Termo"
                    >
                      <FileText size={18} />
                    </button>
                    {/* Botão Editar (Amarelo) */}
                    <button
                      onClick={() => { setEditingItem(item); setShowModal(true); }}
                      style={{ backgroundColor: '#fcd34d', color: 'white', padding: '8px', borderRadius: '6px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                      title="Editar"
                    >
                      <Edit size={18} />
                    </button>
                    {/* Botão Excluir (Vermelho) */}
                    <button
                      onClick={() => handleDelete(item.id, item.nome)}
                      style={{ backgroundColor: '#ef4444', color: 'white', padding: '8px', borderRadius: '6px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                      title="Excluir"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
        
    {/* ===========================================
    // RODAPÉ COM ASSINATURA ADICIONADA
    // =========================================== */}
    <footer style={{ textAlign: 'center', marginTop: '32px', paddingBottom: '16px' }}>
        <p style={{ color: '#9ca3af', fontSize: '14px', margin: 0 }}>
            Criado by Vitor Nogueira 2025
        </p>
    </footer>

      {showModal && (
        <ItemModal
          item={editingItem} 
          onSave={handleAddEdit}
          onClose={() => { setShowModal(false); setEditingItem(null); }}
        />
      )}

      {showTermModal && selectedItem && (
        <TermModal
          item={selectedItem}
          onDownload={downloadTerm}
          onClose={() => setShowTermModal(false)}
        />
      )}
    </div>
  );
};

export default InventorySystem;