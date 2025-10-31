// Proper test that will definitely log something
console.log('=== Testing All Imports ===');

try {
  const React = await import('react');
  console.log('✅ React imported successfully');
  
  const ReactDOM = await import('react-dom/client');
  console.log('✅ ReactDOM imported successfully');
  
  const FramerMotion = await import('framer-motion');
  console.log('✅ Framer Motion imported successfully');
  console.log('   Motion component:', typeof FramerMotion.motion.div);
  
  const ReactRouter = await import('react-router-dom');
  console.log('✅ React Router DOM imported successfully');
  console.log('   BrowserRouter:', typeof ReactRouter.BrowserRouter);
  console.log('   Routes:', typeof ReactRouter.Routes);
  console.log('   Route:', typeof ReactRouter.Route);
  console.log('   Link:', typeof ReactRouter.Link);
  
  console.log('🎉 ALL IMPORTS SUCCESSFUL!');
} catch (error: any) {
  console.error('❌ Import failed:', error.message);
}