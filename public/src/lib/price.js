export function getEstimatedPrice({ category, option, fabric }) {
  const normalizedCategory = category?.trim() || ''
  const normalizedOption = option?.trim() || ''
  const normalizedFabric = fabric?.trim() || ''

  if (normalizedCategory === 'العبايات') {
    if (normalizedOption.includes('عباية رسمية')) {
      return normalizedFabric === 'مخمل / كاتفة' ? '450 د.ل' : '480/500 د.ل'
    }

    if (normalizedOption.includes('عباية عادية')) {
      return '300 د.ل'
    }

    if (normalizedOption.includes('عباية كلوش')) {
      return normalizedFabric === 'مخمل / كاتفة' ? '450 د.ل' : '490/540 د.ل'
    }

    if (normalizedOption.includes('عباية مطرزة')) {
      return '700/900 د.ل'
    }

    if (normalizedOption.includes('عباية مناسبات')) {
      return '800/1200 د.ل'
    }
  }

  if (normalizedCategory === 'البيجامات') {
    if (normalizedOption.includes('قطعتين')) {
      return normalizedFabric === 'حرير' ? '200 د.ل' : '150 د.ل'
    }

    if (normalizedOption.includes('ثلاثة قطع')) {
      return normalizedFabric === 'حرير' ? '250 د.ل' : '180 د.ل'
    }

    if (normalizedOption.includes('فستان')) {
      return normalizedFabric === 'حرير' ? '170 د.ل' : '150 د.ل'
    }
  }

  if (normalizedCategory === 'الفساتين') {
    if (normalizedOption.includes('أعياد')) {
      return '350/500 د.ل'
    }

    if (normalizedOption.includes('زيارات')) {
      return '400/650 د.ل'
    }

    if (normalizedOption.includes('مناسبات بناتية')) {
      return '500/750 د.ل'
    }

    if (normalizedOption.includes('vip')) {
      return '800/1000 د.ل'
    }

    if (normalizedOption.includes('محضر وزواج')) {
      return '1000/1300 د.ل'
    }
  }

  if (normalizedCategory === 'البدل') {
    if (normalizedOption.includes('بدلة رسمية')) {
      return '550 د.ل'
    }

    if (normalizedOption.includes('بدلة تنورة')) {
      return '550 د.ل'
    }

    if (normalizedOption.includes('بدلة زيارات')) {
      return '600 د.ل'
    }
  }

  return 'قيد التحديد'
}
