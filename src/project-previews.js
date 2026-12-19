// Illustrative dashboard excerpts based on the verified CI screenshots.
// The original screenshots remain available in each project's README.
export const dashboardPreviews = {
  n8n: {
    en: {
      brand: 'Lead Operations', category: 'n8n automation', title: 'Lead and follow-up monitor',
      description: 'Inbound routing, queued responses and scheduled messages.',
      action: 'Refresh data', metrics: [['Pending', '0'], ['Running', '0'], ['Sent', '7'], ['Failed', '3']],
      sections: ['Recent leads', 'Delivery queue']
    },
    pt: {
      brand: 'Operações de leads', category: 'Automação n8n', title: 'Monitor de leads e acompanhamentos',
      description: 'Triagem, respostas em fila e mensagens agendadas.',
      action: 'Atualizar dados', metrics: [['Pendentes', '0'], ['Em execução', '0'], ['Enviadas', '7'], ['Falhas', '3']],
      sections: ['Leads recentes', 'Fila de envio']
    }
  },
  marketplace: {
    en: {
      brand: 'Split Market', category: 'Marketplace payments', title: 'Financial operations',
      description: 'Simulated checkout, split allocation and reconciliation.',
      action: 'Refresh data', metrics: [['Orders', '4'], ['Net gross', 293.08], ['Marketplace fees', 30.34], ['Reconciliation', 'Balanced']],
      sections: ['Multi-seller checkout', 'Orders']
    },
    pt: {
      brand: 'Split Market', category: 'Pagamentos do marketplace', title: 'Operações financeiras',
      description: 'Checkout simulado, divisão de valores e conciliação.',
      action: 'Atualizar dados', metrics: [['Pedidos', '4'], ['Valor líquido', 293.08], ['Taxas', 30.34], ['Conciliação', 'Conciliado']],
      sections: ['Checkout multivendedor', 'Pedidos']
    }
  },
  agent: {
    en: {
      brand: 'Agent Studio', category: 'Async agent operations', title: 'Agent orchestration',
      description: 'Route requests, monitor execution and approve simulated tools.',
      action: null, metrics: [['Sessions', '2'], ['Completed', '6'], ['Needs approval', '0'], ['Mock tokens', '487']],
      sections: ['Create request', 'Execution queue']
    },
    pt: {
      brand: 'Agent Studio', category: 'Operações assíncronas de agentes', title: 'Orquestração de agentes',
      description: 'Triagem de solicitações, execução e aprovação de ferramentas simuladas.',
      action: null, metrics: [['Sessões', '2'], ['Concluídas', '6'], ['Aguardam aprovação', '0'], ['Tokens simulados', '487']],
      sections: ['Criar solicitação', 'Fila de execução']
    }
  }
};
export const previewCopy = {
  en: { badge: 'MOCK · Local demo', caption: 'Dashboard illustration · demo data' },
  pt: { badge: 'SIMULAÇÃO · Demo local', caption: 'Ilustração do painel · dados de demonstração' }
};
