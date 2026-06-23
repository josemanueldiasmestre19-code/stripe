export function SuccessBanner() {
  return (
    <div className="border-b border-green-200 bg-green-50">
      <div className="section flex items-center justify-center gap-3 py-3.5">
        <svg className="h-5 w-5 flex-shrink-0 text-green-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
        </svg>
        <p className="text-center text-sm font-medium text-green-800">
          Pagamento confirmado! Vais receber um email em breve com o formulário de briefing e os próximos passos.
        </p>
      </div>
    </div>
  );
}
