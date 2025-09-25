import 'package:flutter/material.dart';
import 'package:provider/provider.dart'; // <-- Add this import
import 'providers/product_provider.dart';
import 'package:assignment_dart/screens/product_screen.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => ProductProvider()),
        // Add UserProvider, OfferProvider here
      ],
      child: MyApp(),
    ),
  );
}

class MyApp extends StatelessWidget {
  const MyApp({super.key}); // <-- Add Key parameter

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: "CRUD App",
      debugShowCheckedModeBanner: false,
      theme: ThemeData(primarySwatch: Colors.blue),
      home: ProductListScreen(),
    );
  }
}
