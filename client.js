window.__ModuleLoader__.load({
  id: 'dsh-grill-me',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'dsh-grill-me';
    const COMMAND_NAME = 'grill-me';
    const CORDIS_ORIGINAL = Symbol.for('cordis.original');

    const LOCALES = {
      zh: {
        'command.label': '需求追问',
        'command.description': '逐枝追问澄清需求与方案',
      },
      en: {
        'command.label': 'Grill Me',
        'command.description': 'Interview to clarify plans before coding',
      },
      ja: {
        'command.label': '設計インタビュー',
        'command.description': '実装前に対話形式で要件と設計を詰める',
      },
      de: {
        'command.label': 'Design-Interview',
        'command.description': 'Anforderungen vor dem Coden per Interview klären',
      },
      es: {
        'command.label': 'Entrevista',
        'command.description': 'Aclarar requisitos y diseño antes de programar',
      },
      fr: {
        'command.label': 'Entretien',
        'command.description': 'Clarifier le plan par entretien avant de coder',
      },
      pt: {
        'command.label': 'Entrevista',
        'command.description': 'Esclarecer requisitos e design antes de codar',
      },
      ru: {
        'command.label': 'Интервью',
        'command.description': 'Уточнить требования и план через интервью',
      },
    };

    function unwrapCordisService(service) {
      if (!service || (typeof service !== 'object' && typeof service !== 'function')) {
        return service;
      }
      try {
        return service[CORDIS_ORIGINAL] ?? service;
      } catch {
        return service;
      }
    }

    /** Monochrome 14px Lucide-weight speech-bubble question icon matching DSH `/` rows. */
    function GrillMeCommandIcon(props) {
      const size = props?.size ?? 14;
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.75,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': 'true',
        },
        h('path', { d: 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z' }),
        h('path', { d: 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3' }),
        h('path', { d: 'M12 17h.01' }),
      );
    }

    /** Case-insensitive substring or ordered-subsequence match against a localized label. */
    function matchesCommandLabel(label, query) {
      const needle = typeof query === 'string' ? query.trim().toLowerCase() : '';
      if (!needle) return false;
      const haystack = typeof label === 'string' ? label.toLowerCase() : '';
      if (!haystack) return false;
      if (haystack.includes(needle)) return true;
      let at = 0;
      for (const ch of needle) {
        const found = haystack.indexOf(ch, at);
        if (found < 0) return false;
        at = found + 1;
      }
      return true;
    }

    function patchCommandUiCandidates(commandUi, t) {
      const target = unwrapCordisService(commandUi);
      if (!target || typeof target.candidates !== 'function') return undefined;

      const hadOwn = Object.prototype.hasOwnProperty.call(target, 'candidates');
      const ownDesc = hadOwn ? Object.getOwnPropertyDescriptor(target, 'candidates') : undefined;
      const proto = Object.getPrototypeOf(target);
      const original = ownDesc ? ownDesc.value : proto?.candidates ?? target.candidates;
      if (typeof original !== 'function') return undefined;

      let disposed = false;
      const decorate = (row) => ({
        ...row,
        label: t('command.label'),
        description: t('command.description'),
        icon: GrillMeCommandIcon,
      });

      const wrapped = async function (session, req) {
        const rows = await original.call(this, session, req);
        if (disposed || !Array.isArray(rows)) return rows;

        let matched = false;
        const next = rows.map((row) => {
          if (row?.name !== COMMAND_NAME) return row;
          matched = true;
          return decorate(row);
        });
        if (matched) return next;

        const query = typeof req?.query === 'string' ? req.query : '';
        const label = t('command.label');
        if (!query || !matchesCommandLabel(label, query)) return next;

        const sessionId = typeof session?.sessionId === 'string' ? session.sessionId : '';
        const descriptor = sessionId
          ? this?.directory?.resolve?.(sessionId, COMMAND_NAME)
          : undefined;
        if (!descriptor) return next;
        if (req?.position !== 'leading' && descriptor.input !== undefined) return next;

        return [
          ...next,
          decorate({
            name: descriptor.name,
            description: descriptor.description,
            ...(descriptor.input !== undefined ? { hint: descriptor.input.hint } : {}),
          }),
        ];
      };

      target.candidates = wrapped;

      return () => {
        disposed = true;
        const currentDesc = Object.getOwnPropertyDescriptor(target, 'candidates');
        if (currentDesc?.value === wrapped) {
          if (hadOwn && ownDesc) Object.defineProperty(target, 'candidates', ownDesc);
          else delete target.candidates;
        }
      };
    }

    const inject = ['locale'];

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, LOCALES), 'dsh-grill-me: locale');
      const t = ctx.locale.bind(NS);

      const installCommandFace = (scope) => {
        const commandUi = scope?.commandUi ?? scope?.get?.('commandUi');
        if (!commandUi) return;
        scope.effect(
          () => patchCommandUiCandidates(commandUi, t),
          'dsh-grill-me: command menu face',
        );
      };

      if (typeof ctx.inject === 'function') {
        ctx.inject(['commandUi'], installCommandFace);
      } else if (ctx.commandUi) {
        installCommandFace(ctx);
      }
    }

    return {
      inject,
      apply,
      LOCALES,
      GrillMeCommandIcon,
      matchesCommandLabel,
      patchCommandUiCandidates,
    };
  },
});
