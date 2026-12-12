/** The Ribbon (D12): tabs, groups and commands, each command with the permissions that show it. A tab appears when at least one of its commands does. `sprint` marks a screen that arrives in that Phase 7 sprint. */
export interface RibbonCmd { id: string; label: string; icon: string; key: string; perms: string[]; screen: string; primary?: boolean; sprint?: string }
export interface RibbonGroup { label: string; items: RibbonCmd[] }
export interface RibbonTab { id: string; label: string; key: string; groups: RibbonGroup[] }
const C = (id: string, label: string, icon: string, key: string, perms: string[], o: Partial<RibbonCmd> = {}): RibbonCmd => ({ id, label, icon, key, perms, screen: o.screen ?? id, ...o });

export const RIBBON: RibbonTab[] = [
  { id: 'gen', label: 'البيانات العامة', key: 'KeyD', groups: [
    { label: 'المؤسسة', items: [C('org', 'بيانات المؤسسة', 'store', 'KeyB', ['settings.branch'], { primary: true }), C('opsettings', 'إعدادات التشغيل', 'gear', 'KeyT', ['settings.branch', 'settings.security'], { screen: 'settings' })] },
    { label: 'الطباعة', items: [C('rcptset', 'إعدادات طباعة فاتورة البيع', 'print', 'KeyF', ['settings.branch']), C('labelset', 'إعدادات طباعة الباركود', 'barcode', 'KeyL', ['settings.branch']), C('barcodes', 'طباعة باركود', 'barcode', 'KeyP', ['item.view']), C('drawer', 'فتح الدرج', 'wallet', 'KeyJ', ['sale.void']), C('contractpaper', 'إصدار فاتورة ورقية للتعاقد', 'file', 'KeyC', ['contract.view'])] },
    { label: 'البيانات', items: [C('backup', 'أخذ نسخة احتياطية', 'shield', 'KeyN', ['settings.security']), C('backupauto', 'نسخ احتياطية دورية', 'clock', 'KeyR', ['settings.security']), C('dbsize', 'حجم قاعدة البيانات', 'chart', 'KeyS', ['settings.security'], { screen: 'backup' })] } ] },
  { id: 'inv', label: 'الأصناف', key: 'KeyI', groups: [
    { label: 'قائمة الأصناف', items: [C('items2', 'قائمة الأصناف وكارت الصنف', 'box', 'KeyL', ['item.view'], { screen: 'items', primary: true }), C('catalogs', 'وحدات الأصناف والأماكن والمجموعات', 'tag', 'KeyU', ['item.update']), C('barcodes2', 'طباعة باركود', 'barcode', 'KeyP', ['item.view'], { screen: 'barcodes' })] },
    { label: 'الصلاحية والنواقص', items: [C('expiry', 'الصلاحية والنواقص والتقييم', 'cal', 'KeyB', ['expiry.alerts.view', 'stock.view']), C('productrpt', 'تقارير الأصناف (الإضافة والأسعار)', 'chart', 'KeyT', ['item.view'], { sprint: '8' })] },
    { label: 'الموقوف والاستيراد', items: [C('deleted', 'الأصناف الموقوفة والمحذوفة', 'trash', 'KeyR', ['deleted_items.view']), C('import', 'استيراد من eStock', 'file', 'KeyE', ['item.import'])] } ] },
  { id: 'stores', label: 'المخازن', key: 'KeyK', groups: [
    { label: 'المخازن', items: [C('stores', 'المخازن والتحويل بينها', 'truck', 'KeyN', ['store.transfer.internal', 'settings.branch'], { primary: true })] },
    { label: 'الجرد', items: [C('stocktake', 'جرد وضبط كميات الأصناف', 'clip', 'KeyJ', ['stocktake.count', 'stock.adjust', 'stock.adjust.approve']), C('periodicstock', 'الجرد الدوري', 'clip', 'KeyD', ['stocktake.count'], { sprint: '8' })] },
    { label: 'تقارير المخازن', items: [C('storerpt', 'كميات الأصناف وحركة الصنف', 'chart', 'KeyQ', ['stock.view'], { sprint: '8' })] } ] },
  { id: 'sup', label: 'الموردين', key: 'KeyV', groups: [
    { label: 'الموردين', items: [C('suppliers', 'قائمة الموردين', 'users', 'KeyS', ['supplier.view'], { primary: true }), C('suppliers_stmt', 'كشف حساب مورد', 'file', 'KeyK', ['supplier.view'], { sprint: '8' })] },
    { label: 'الأسعار', items: [C('supplier_prices', 'تعديل أسعار مورد', 'tag', 'KeyA', ['supplier.view'], { sprint: '8' }), C('price_compare', 'مقارنة أسعار صنف للموردين', 'chart', 'KeyC', ['supplier.view'], { sprint: '8' })] } ] },
  { id: 'buy', label: 'المشتريات', key: 'KeyP', groups: [
    { label: 'فواتير الشراء', items: [C('pinv', 'فاتورة شراء', 'file', 'KeyP', ['purchase_invoice.create'], { primary: true }), C('pret', 'مرتجع شراء', 'undo', 'KeyR', ['purchase_return.create'])] },
    { label: 'أوامر الشراء', items: [C('po', 'أوامر الشراء', 'clip', 'KeyO', ['purchase_order.create'])] },
    { label: 'تقارير المشتريات', items: [C('buyrpt', 'ملخص فواتير المشتريات وحركة صنف', 'chart', 'KeyT', ['purchase_invoice.create'], { sprint: '8' })] } ] },
  { id: 'cust', label: 'العملاء', key: 'KeyU', groups: [
    { label: 'العملاء', items: [C('customers', 'قائمة العملاء والآجل والتحصيل', 'users', 'KeyL', ['customer.view'], { primary: true })] },
    { label: 'التعاقدات', items: [C('contracts', 'التعاقدات والمطالبات', 'shield', 'KeyI', ['contract.view'])] } ] },
  { id: 'sales', label: 'المبيعات', key: 'KeyS', groups: [
    { label: 'الفواتير', items: [C('sale2', 'فاتورة المبيعات', 'cart', 'KeyS', ['sale.create'], { screen: 'sale', primary: true }), C('returns', 'مرتجع واستبدال', 'undo', 'KeyR', ['sale.return', 'sale.swap']), C('held', 'الفواتير المعلّقة', 'pause', 'KeyH', ['sale.hold']), C('invoices', 'سجل الفواتير', 'history', 'KeyC', ['sale.create', 'sale.view_own', 'sale.view_all'])] },
    { label: 'التوصيل', items: [C('deliveries', 'توصيل الفواتير', 'truck', 'KeyD', ['home_delivery.create'])] },
    { label: 'الدرج والفاتورة الإلكترونية', items: [C('session', 'جلسة الكاشير', 'wallet', 'KeyJ', ['cashier_session.open']), C('closing', 'تقفيل الدرج واليوم', 'check', 'KeyL', ['drawer.close.review']), C('eta', 'الفاتورة الإلكترونية', 'file', 'KeyE', ['compliance.eta.view'])] } ] },
  { id: 'daily', label: 'الحسابات اليومية', key: 'KeyY', groups: [
    { label: 'النقدية', items: [C('ledger', 'النقدية المتاحة وصرف وتوريد وسحب', 'wallet', 'KeyL', ['ledger.view'], { primary: true })] },
    { label: 'الشيكات', items: [C('cheques', 'إصدار واستلام الشيكات', 'file', 'KeyC', ['bank_cheque.manage'])] } ] },
  { id: 'acc', label: 'الحسابات العامة', key: 'KeyA', groups: [
    { label: 'الحسابات', items: [C('books', 'شجرة الحسابات والقيود والقوائم المالية', 'chart', 'KeyF', ['statements.view'], { primary: true })] } ] },
  { id: 'ops', label: 'الطلبيات', key: 'KeyO', groups: [
    { label: 'الطلبات والنواقص', items: [C('requests', 'كشكول النواقص وطلبات العملاء', 'bell', 'KeyN', ['customer_request.create', 'shortage.view'], { primary: true }), C('notify', 'إبلاغ العملاء', 'bell', 'KeyB', ['notification.view']), C('handovers', 'التسليم والتوصيل', 'truck', 'KeyD', ['customer_request.create'])] },
    { label: 'الطلبيات', items: [C('stages', 'مراحل الطلبيات', 'clip', 'KeyS', ['purchase_order.create', 'receiving.verify'])] },
    { label: 'الفريق', items: [C('tasks', 'المهام', 'check', 'KeyT', ['staff_tasks.my', 'staff_tasks.manage']), C('attendance', 'الحضور والإجازات', 'cal', 'KeyA', ['attendance.record_own', 'attendance.approve']), C('alerts', 'التنبيهات', 'bell', 'KeyI', ['notification.view'])] } ] },
  { id: 'hr', label: 'شئون العاملين', key: 'KeyW', groups: [
    { label: 'الموظفين', items: [C('people2', 'الموظفون وصلاحياتهم', 'users', 'KeyU', ['user.view'], { screen: 'people', primary: true })] },
    { label: 'المرتبات', items: [C('payroll', 'ترحيل كشوف المرتبات وصرف الرواتب', 'wallet', 'KeyP', ['payroll.view'])] } ] },
  { id: 'rep', label: 'التقارير', key: 'KeyR', groups: [
    { label: 'مركز التقارير', items: [C('reports', 'مركز التقارير', 'chart', 'KeyC', ['report.view'], { primary: true })] } ] },
  { id: 'adm', label: 'الإدارة', key: 'KeyM', groups: [
    { label: 'الأمان', items: [C('people', 'المستخدمون والصلاحيات', 'users', 'KeyU', ['user.view']), C('devices', 'الأجهزة', 'shield', 'KeyD', ['device.approve'])] },
    { label: 'النظام', items: [C('settings', 'الإعدادات', 'gear', 'KeyS', ['settings.branch', 'settings.security']), C('about', 'عن البرنامج', 'file', 'KeyB', ['user.view', 'licence.view'])] } ] },
];

/** The Ribbon one person sees: only commands whose permissions they hold, and only tabs with something in them. */
export function ribbonFor(perms: Set<string>): RibbonTab[] {
  return RIBBON.map(t => ({ ...t, groups: t.groups.map(g => ({ ...g, items: g.items.filter(c => c.perms.some(p => perms.has(p))) })).filter(g => g.items.length) })).filter(t => t.groups.length);
}
