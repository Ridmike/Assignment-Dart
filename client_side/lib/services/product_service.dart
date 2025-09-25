import 'dart:convert';
import 'package:assignment_dart/core/api_client.dart';
import 'package:assignment_dart/models/product.dart';

class ProductService {
  static final ApiClient _apiClient = ApiClient();

  static Future<List<Product>> getProducts() async {
    final response = await _apiClient.get("products");
    final data = jsonDecode(response.body);
    return (data as List).map((item) => Product.fromJson(item)).toList();
  }

  static Future<Product> getProductById(String id) async {
    final response = await _apiClient.get("products/$id");
    final data = jsonDecode(response.body);
    return Product.fromJson(data);
  }

  static Future<List<Product>> deleteProduct(String id) async {
    final response = await _apiClient.delete("products/$id");
    final data = jsonDecode(response.body);
    return (data as List).map((item) => Product.fromJson(item)).toList();
  }

  static Future<Product> createProduct(Map<String, dynamic> product) async {
    final response = await _apiClient.post("products", product);
    final data = jsonDecode(response.body);
    return Product.fromJson(data);
  }
}
