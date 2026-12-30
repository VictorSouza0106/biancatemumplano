import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'opportunity',
        loadComponent: () =>
            import('./proposals/opportunity/opportunity.component').then(
                m => m.OpportunityComponent
            )
    },
    {
        path: 'jucimara',
        loadComponent: () =>
            import('./proposals/jucimara/jucimara.component').then(
                m => m.JucimaraComponent
            )
    },
    {
        path: 'queren-larissa',
        loadComponent: () =>
            import('./proposals/queren-larissa/queren-larissa.component').then(
                m => m.QuerenLarissaComponent
            )
    },
    {
        path: 'mayara-despedida-de-solteira',
        loadComponent: () =>
            import('./proposals/mayara-despedida-de-solteira/mayara-despedida-de-solteira.component').then(
                m => m.MayaraDespedidaDeSolteiraComponent
            )
    },
    {
        path: 'daniella-malaquias',
        loadComponent: () =>
            import('./proposals/daniella-malaquias/daniella-malaquias.component').then(
                m => m.DaniellaMalaquiasComponent
            )
    },
    {
        path: 'ualaf-pedido-de-noivado',
        loadComponent: () =>
            import('./proposals/ualaf-pedido-de-noivado/ualaf-pedido-de-noivado.component').then(
                m => m.UalafPedidoDeNoivadoComponent
            )
    },
    {
        path: 'julio-monteiro',
        loadComponent: () =>
            import('./proposals/julio-monteiro/julio-monteiro.component').then(
                m => m.JulioMonteiroComponent
            )
    },
    {
        path: 'michelle',
        loadComponent: () =>
            import('./proposals/michelle/michelle.component').then(
                m => m.MichelleComponent
            )
    },
    {
        path: 'thais-carolina',
        loadComponent: () =>
            import('./proposals/thais-carolina/thais-carolina.component').then(
                m => m.ThaisCarolinaComponent
            )
    },
    {
        path: 'ana-beatriz',
        loadComponent: () =>
            import('./proposals/ana-beatriz/ana-beatriz.component').then(
                m => m.AnaBeatrizComponent
            )
    },
    {
        path: 'jessica-matias-corporativo',
        loadComponent: () =>
            import('./proposals/jessica-matias-corporativo/jessica-matias-corporativo.component').then(
                m => m.JessicaMatiasCorporativoComponent
            )
    },
    {
        path: 'jessica-matias-ensaio-corporativo',
        loadComponent: () =>
            import('./proposals/jessica-matias-ensaio-corporativo/jessica-matias-ensaio-corporativo.component').then(
                m => m.JessicaMatiasEnsaioCorporativoComponent
            )
    }
];
